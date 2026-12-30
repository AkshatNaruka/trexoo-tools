import { NextRequest, NextResponse } from "next/server";
import { verifyDownloadToken } from "@/lib/download-token";
import { DOWNLOADS } from "@/lib/downloads";
import { getProductBySlug } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

function resolveOrigin(req: NextRequest): string {
  const proto = req.headers.get("x-forwarded-proto") || req.nextUrl.protocol.replace(":", "") || "https";
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || "";
  if ((proto === "http" || proto === "https") && /^[A-Za-z0-9.:-]+$/.test(host)) {
    return `${proto}://${host}`;
  }
  return SITE_URL;
}

/**
 * Generates a per-order bash installer script for one-time purchase apps.
 * Downloads through /api/download with the buyer's token and enforces SHA-256,
 * minimum macOS, real CPU arch, and strict code signature verification.
 */
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  const claims = verifyDownloadToken(token);
  if (!claims || !token) {
    return new NextResponse(
      "#!/bin/bash\necho '[error] This install link is invalid or has expired. Visit https://mac.everytools.top/support#lost-key for a fresh link.' >&2\nexit 1\n",
      { status: 401, headers: { ...NO_STORE, "Content-Type": "text/x-shellscript; charset=utf-8" } }
    );
  }

  const product = getProductBySlug(claims.slug);
  if (!product || product.draft) {
    return new NextResponse(
      "#!/bin/bash\necho '[error] Product not available.' >&2\nexit 1\n",
      { status: 404, headers: { ...NO_STORE, "Content-Type": "text/x-shellscript; charset=utf-8" } }
    );
  }

  const origin = resolveOrigin(req);
  const slugs = product.includes ?? [product.slug];
  const entries = slugs.flatMap((slug) => {
    const info = DOWNLOADS[slug];
    if (!info) return [];
    const qs = product.includes
      ? `token=${encodeURIComponent(token)}&app=${encodeURIComponent(slug)}`
      : `token=${encodeURIComponent(token)}`;
    return [{ slug, name: info.name, sha256: info.zip.sha256, url: `${origin}/api/download?${qs}` }];
  });

  if (entries.length === 0) {
    return new NextResponse(
      "#!/bin/bash\necho '[error] No archives found for this order.' >&2\nexit 1\n",
      { status: 404, headers: { ...NO_STORE, "Content-Type": "text/x-shellscript; charset=utf-8" } }
    );
  }

  const calls = entries
    .map((e) => `install_paid "${e.name}" "${e.sha256}" "${e.url}"`)
    .join("\n");

  const script = `#!/bin/bash
# Order-specific installer for ${product.name}.
# Link expires automatically; visit ${SITE_URL}/support#lost-key for a fresh link.
set -euo pipefail

INSTALL_DIR="\${TREXOO_INSTALL_DIR:-/Applications}"
GREEN='\\033[0;32m'
BLUE='\\033[0;34m'
RED='\\033[0;31m'
NC='\\033[0m'

info() { echo -e "\${BLUE}[info]\${NC} $1"; }
ok()   { echo -e "\${GREEN}[ok]\${NC} $1"; }
fail() { echo -e "\${RED}[error]\${NC} $1" >&2; exit 1; }

fetch() { curl -fsSL --connect-timeout 15 --speed-time 15 --speed-limit 500 --retry 4 --retry-all-errors "$@"; }

host_arch() {
  if [ "$(sysctl -n hw.optional.arm64 2>/dev/null || echo 0)" = "1" ]; then echo arm64; else echo x86_64; fi
}

version_ge() {
  local IFS=.
  local have=($1) need=($2) i a b
  for i in 0 1 2; do
    a=\${have[i]:-0}; b=\${need[i]:-0}
    a=\${a//[^0-9]/}; b=\${b//[^0-9]/}
    [ -z "$a" ] && a=0
    [ -z "$b" ] && b=0
    [ "$a" -gt "$b" ] && return 0
    [ "$a" -lt "$b" ] && return 1
  done
  return 0
}

install_paid() {
  local name="$1" expected="$2" url="$3" tmp archive app plist minimum executable binary archs host dest stage backup
  if [[ "$name" == "CaptionWala" ]]; then
    [[ "$(host_arch)" == "arm64" ]] && version_ge "$(sw_vers -productVersion)" "26.0" || fail "CaptionWala needs macOS 26 or later on a Mac with Apple silicon, so it was not installed."
  fi

  tmp=$(mktemp -d "$TMP_DIR/XXXXXX")
  archive="$tmp/$name.zip"
  info "Downloading $name..."
  fetch -o "$archive" "$url" || fail "Could not download $name. Your link may have expired. Get a fresh link at ${SITE_URL}/support#lost-key"

  actual=$(shasum -a 256 "$archive" | cut -d' ' -f1)
  [[ "$actual" == "$expected" ]] || fail "The download does not match its published checksum, so $name was not installed."

  unzip -q -o "$archive" -d "$tmp"
  app="$tmp/$name.app"
  [[ -d "$app" ]] || fail "$name.zip does not contain $name.app, so nothing was installed."

  plist="$app/Contents/Info.plist"
  host="$(host_arch)"
  minimum=$(/usr/libexec/PlistBuddy -c "Print :LSMinimumSystemVersion" "$plist" 2>/dev/null || true)
  if [[ -n "$minimum" ]] && ! version_ge "$(sw_vers -productVersion)" "$minimum"; then
    fail "$name needs macOS $minimum or later. This Mac is on macOS $(sw_vers -productVersion), so it was not installed."
  fi
  executable=$(/usr/libexec/PlistBuddy -c "Print :CFBundleExecutable" "$plist" 2>/dev/null || echo "$name")
  binary="$app/Contents/MacOS/$executable"
  if [[ -f "$binary" ]]; then
    archs=$(lipo -archs "$binary" 2>/dev/null || true)
    if [[ -n "$archs" && " $archs " != *" $host "* ]]; then
      fail "$name is built for $archs, but this Mac is $host, so it was not installed."
    fi
  fi

  if ! codesign --verify --deep --strict "$app" 2>/dev/null; then
    fail "$name's signature does not check out, so it was not installed. Your existing copy, if any, was left alone."
  fi

  dest="$INSTALL_DIR/$name.app"
  stage="$INSTALL_DIR/.$name.installing.$$"
  backup="$INSTALL_DIR/.$name.previous.$$"
  rm -rf "$stage" "$backup"
  if ! ditto "$app" "$stage"; then
    rm -rf "$stage"
    fail "Could not copy $name into $INSTALL_DIR, so it was not installed. Your existing copy, if any, was left alone."
  fi

  if pgrep -x "$name" &>/dev/null; then
    info "Closing $name..."
    killall "$name" 2>/dev/null || true
    sleep 1
  fi

  if [[ -e "$dest" ]]; then
    mv "$dest" "$backup" || { rm -rf "$stage"; fail "Could not move the existing $name aside, so nothing was changed."; }
  fi
  if ! mv "$stage" "$dest"; then
    [[ -e "$backup" ]] && mv "$backup" "$dest"
    rm -rf "$stage"
    fail "Could not put $name in $INSTALL_DIR. Your existing copy, if any, was left alone."
  fi
  rm -rf "$backup"
  ok "$name is in $INSTALL_DIR."
  LAST="$dest"
}

TMP_DIR=$(mktemp -d /tmp/trexoo_paid_XXXXXX)
trap 'rm -rf "$TMP_DIR"' EXIT
LAST=""
${calls}
if [[ "${entries.length}" -eq 1 && -n "$LAST" ]]; then
  [[ -n "\${TREXOO_NO_OPEN:-}" ]] || open "$LAST"
else
  ok "All done. Open them from your Applications folder."
fi
`;

  return new NextResponse(script, {
    status: 200,
    headers: { ...NO_STORE, "Content-Type": "text/x-shellscript; charset=utf-8" },
  });
}
