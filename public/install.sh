#!/bin/bash
# Install Trexoo Mac apps into /Applications.
#
#   curl -fsSL https://mac.everytools.top/install.sh | bash -s jsonlens
#   curl -fsSL https://mac.everytools.top/install.sh | bash -s devset
#
# It downloads each app, checks it against the published checksum and copies it to
# /Applications. It never asks for your password.
#
# The apps are not registered with Apple, so macOS cannot vouch for them. A file that a browser
# downloads gets a "quarantine" mark and macOS then warns about it. This script downloads with curl,
# which does not add that mark, and it never removes Apple's marks or re-signs the bundle. The
# published bundle signature and checksum must both match, and an existing copy is replaced only
# after the new one has been checked.

set -euo pipefail

# Notchly did not change, so its file is on the earlier release.
RELEASES="https://github.com/AkshatNaruka/trexoo-tools/releases/download"
INSTALL_DIR="${TREXOO_INSTALL_DIR:-/Applications}"

GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m'

info() { echo -e "${BLUE}[info]${NC} $1"; }
ok()   { echo -e "${GREEN}[ok]${NC} $1"; }
fail() { echo -e "${RED}[error]${NC} $1"; exit 1; }

# Gives up on a connection that has frozen and tries again, instead of waiting for ever.
fetch() { curl -fsSL --connect-timeout 15 --speed-time 15 --speed-limit 500 --retry 4 --retry-all-errors "$@"; }

# The real processor, even when this shell runs under Rosetta.
host_arch() {
  if [ "$(sysctl -n hw.optional.arm64 2>/dev/null || echo 0)" = "1" ]; then echo arm64; else echo x86_64; fi
}

# True when macOS version $1 is at least $2. Versions look like 13.0, 26.8.1.
version_ge() {
  local IFS=.
  local have=($1) need=($2) i a b
  for i in 0 1 2; do
    a=${have[i]:-0}; b=${need[i]:-0}
    a=${a//[^0-9]/}; b=${b//[^0-9]/}
    [ -z "$a" ] && a=0
    [ -z "$b" ] && b=0
    [ "$a" -gt "$b" ] && return 0
    [ "$a" -lt "$b" ] && return 1
  done
  return 0
}

install_one() {
  local raw="$1" tool name base tmp archive expected actual app dest
  tool=$(echo "$raw" | tr '[:upper:]' '[:lower:]')
  case "$tool" in
    notchly|macnotch) name="Notchly" ;;
    portpilot)        name="PortPilot" ;;
    spaceex)          name="SpaceEX" ;;
    jsonlens)         name="JSONLens" ;;
    hashcheck)        name="HashCheck" ;;
    timestamp)        name="Timestamp" ;;
    subnetmate)       name="SubnetMate" ;;
    textdiff)         name="TextDiff" ;;
    datecalc)         name="DateCalc" ;;
    margincalc)       name="MarginCalc" ;;
    qrforge)          name="QRForge" ;;
    imageshrink)      name="ImageShrink" ;;
    images2pdf)       name="Images2PDF" ;;
    captionwala)      name="CaptionWala" ;;
    glowcue)          fail "GlowCue is not released yet" ;;
    *) fail "Unknown tool: '$raw'. Available: imageshrink, spaceex, captionwala, notchly, portpilot, jsonlens, hashcheck, timestamp, subnetmate, textdiff, datecalc, margincalc, qrforge, images2pdf, and devset for the six developer tools" ;;
  esac
  if [[ "$name" == "CaptionWala" ]]; then
    [[ "$(host_arch)" == "arm64" ]] && version_ge "$(sw_vers -productVersion)" "26.0" || fail "CaptionWala needs macOS 26 or later on a Mac with Apple silicon, so it was not installed."
  fi
  base="$RELEASES/v2.2.0"
  [[ "$name" == "Notchly" ]] && base="$RELEASES/v2.0.0"
  base="${TREXOO_DOWNLOAD_BASE:-$base}"

  tmp=$(mktemp -d "$TMP_DIR/XXXXXX")
  archive="$tmp/$name.zip"
  info "Downloading $name..."
  fetch -o "$archive" "$base/$name.zip" || fail "Could not download $name.zip. Try again, or get it from https://mac.everytools.top/downloads"

  expected=$(fetch "$base/SHA256SUMS.txt" | awk -v f="$name.zip" '$2 == f { print $1 }') || expected=""
  [[ -n "$expected" ]] || fail "Could not get the checksum for $name.zip, so it was not installed."
  actual=$(shasum -a 256 "$archive" | cut -d' ' -f1)
  [[ "$actual" == "$expected" ]] || fail "The download does not match its published checksum, so $name was not installed."

  unzip -q -o "$archive" -d "$tmp"
  app="$tmp/$name.app"
  [[ -d "$app" ]] || fail "$name.zip does not contain $name.app, so nothing was installed."

  # Check the app against this Mac before changing anything. An app built for another
  # processor or a newer macOS cannot run here, so say so instead of installing it.
  local plist="$app/Contents/Info.plist" minimum executable binary archs host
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

  # Never strip security metadata or re-sign. The bundle must still match the signature it shipped with.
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

[[ $# -gt 0 ]] || fail "Say which app, for example: bash -s jsonlens"
TMP_DIR=$(mktemp -d /tmp/trexoo_install_XXXXXX)
trap 'rm -rf "$TMP_DIR"' EXIT

TOOLS=()
for t in "$@"; do
  if [[ "$(echo "$t" | tr '[:upper:]' '[:lower:]')" == "devset" ]]; then TOOLS+=(portpilot jsonlens textdiff timestamp hashcheck subnetmate); else TOOLS+=("$t"); fi
done
for t in "${TOOLS[@]}"; do install_one "$t"; done

# Several windows at once would only be in the way.
if [[ ${#TOOLS[@]} -eq 1 ]]; then
  [[ -n "${TREXOO_NO_OPEN:-}" ]] || open "$LAST"
else
  ok "All done. Open them from your Applications folder."
fi
