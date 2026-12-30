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
# downloads gets a "quarantine" mark and macOS then warns about it. This script leaves that mark off.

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
    [[ "$(uname -m)" == "arm64" && "$(sw_vers -productVersion | cut -d. -f1)" -ge 26 ]] || fail "CaptionWala needs macOS 26 or later on a Mac with Apple silicon, so it was not installed."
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

  if pgrep -x "$name" &>/dev/null; then
    info "Closing $name..."
    killall "$name" 2>/dev/null || true
    sleep 1
  fi

  dest="$INSTALL_DIR/$name.app"
  rm -rf "$dest"
  ditto "$app" "$dest"
  xattr -cr "$dest" 2>/dev/null || true
  # Only repair a broken signature. Signing again would throw away a notarised one.
  codesign --verify "$dest" 2>/dev/null || codesign --force --deep --sign - "$dest" 2>/dev/null || true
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
if [[ ${#TOOLS[@]} -eq 1 ]]; then open "$LAST"; else ok "All done. Open them from your Applications folder."; fi
