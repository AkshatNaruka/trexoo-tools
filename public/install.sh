#!/bin/bash
# ─────────────────────────────────────────────────────────────────────────────
# install.sh — 1-Line Curl Installer for Trexoo macOS Apps
#
# Usage:
#   curl -fsSL https://raw.githubusercontent.com/AkshatNaruka/trexoo-tools/v2.0.0/install.sh | bash -s <tool-name>
#
# Automatically removes Gatekeeper quarantine xattrs so the app opens cleanly.
# ─────────────────────────────────────────────────────────────────────────────

set -euo pipefail

TOOL_RAW="${1:-}"
TOOL=$(echo "$TOOL_RAW" | tr '[:upper:]' '[:lower:]')

BASE_URL="${TREXOO_DOWNLOAD_BASE:-https://github.com/AkshatNaruka/trexoo-tools/releases/download/v2.0.0}"
FALLBACK_BASE="https://mac.everytools.top/downloads"

GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

info() { echo -e "${BLUE}[info]${NC} $1"; }
ok()   { echo -e "${GREEN}[ok]${NC} $1"; }
warn() { echo -e "${YELLOW}[warn]${NC} $1"; }
fail() { echo -e "${RED}[error]${NC} $1"; exit 1; }

case "$TOOL" in
  notchly|macnotch) APP_NAME="Notchly.app";     ASSET="Notchly.zip" ;;
  portpilot)        APP_NAME="PortPilot.app";   ASSET="PortPilot.zip" ;;
  spaceex)          APP_NAME="SpaceEX.app";     ASSET="SpaceEX.zip" ;;
  jsonlens)         APP_NAME="JSONLens.app";    ASSET="JSONLens.zip" ;;
  hashcheck)        APP_NAME="HashCheck.app";   ASSET="HashCheck.zip" ;;
  timestamp)        APP_NAME="Timestamp.app";   ASSET="Timestamp.zip" ;;
  subnetmate)       APP_NAME="SubnetMate.app";  ASSET="SubnetMate.zip" ;;
  textdiff)         APP_NAME="TextDiff.app";    ASSET="TextDiff.zip" ;;
  datecalc)         APP_NAME="DateCalc.app";    ASSET="DateCalc.zip" ;;
  margincalc)       APP_NAME="MarginCalc.app";  ASSET="MarginCalc.zip" ;;
  qrforge)          APP_NAME="QRForge.app";     ASSET="QRForge.zip" ;;
  imageshrink)      APP_NAME="ImageShrink.app"; ASSET="ImageShrink.zip" ;;
  images2pdf)       APP_NAME="Images2PDF.app";  ASSET="Images2PDF.zip" ;;
  *)
    fail "Unknown tool: '$TOOL_RAW'. Available: notchly, portpilot, spaceex, jsonlens, hashcheck, timestamp, subnetmate, textdiff, datecalc, margincalc, qrforge, imageshrink, images2pdf"
    ;;
esac

TMP_DIR=$(mktemp -d /tmp/trexoo_install_XXXXXX)
trap 'rm -rf "$TMP_DIR"' EXIT

ARCHIVE_FILE="$TMP_DIR/$ASSET"
info "Downloading $APP_NAME..."
if ! curl -fsSL -o "$ARCHIVE_FILE" "$BASE_URL/$ASSET"; then
  warn "Primary download failed; trying GitHub Releases mirror..."
  curl -fsSL -o "$ARCHIVE_FILE" "$FALLBACK_BASE/$ASSET" || fail "Could not download $ASSET."
fi

unzip -q -o "$ARCHIVE_FILE" -d "$TMP_DIR"
EXTRACTED_APP="$TMP_DIR/$APP_NAME"
[[ -d "$EXTRACTED_APP" ]] || fail "Expected $APP_NAME inside $ASSET."

TARGET_NAME="${APP_NAME%.app}"
if pgrep -x "$TARGET_NAME" &>/dev/null; then
  info "Closing running instance of $TARGET_NAME..."
  killall "$TARGET_NAME" 2>/dev/null || true
  sleep 1
fi

DEST_APP="/Applications/$APP_NAME"
info "Installing $APP_NAME into /Applications..."
rm -rf "$DEST_APP"
cp -R "$EXTRACTED_APP" "/Applications/"

info "Removing Gatekeeper quarantine flags..."
xattr -cr "$DEST_APP" 2>/dev/null || true
xattr -dr com.apple.quarantine "$DEST_APP" 2>/dev/null || true
codesign --force --deep --sign - "$DEST_APP" 2>/dev/null || true

ok "$APP_NAME installed to /Applications."
info "Launching $TARGET_NAME..."
open "$DEST_APP"
