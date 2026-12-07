# Trexoo — free macOS downloads

Public downloads and the website for the Trexoo macOS tools (SpaceEX, Notchly,
PortPilot, JSONLens, HashCheck, Timestamp, SubnetMate, TextDiff, DateCalc,
MarginCalc, QRForge, ImageShrink, Images2PDF).

Free installers live on the [latest release](https://github.com/AkshatNaruka/trexoo-tools/releases/latest):

| Tool | Download |
| :--- | :--- |
| SpaceEX | [SpaceEX.dmg](https://github.com/AkshatNaruka/trexoo-tools/releases/download/v2.0.0/SpaceEX.dmg) |
| Notchly | [Notchly-1.1.0.dmg](https://github.com/AkshatNaruka/trexoo-tools/releases/download/v2.0.0/Notchly-1.1.0.dmg) |
| All 13 apps | [Release assets](https://github.com/AkshatNaruka/trexoo-tools/releases/tag/v2.0.0) |

## One-line install

```bash
curl -fsSL https://raw.githubusercontent.com/AkshatNaruka/trexoo-tools/v2.0.0/install.sh | bash -s spaceex
```

Replace `spaceex` with any of `notchly portpilot jsonlens hashcheck timestamp
subnetmate textdiff datecalc margincalc qrforge imageshrink images2pdf`.
The installer downloads the zipped `.app`, copies it to `/Applications`, and
strips the Gatekeeper quarantine flag.

## Checksums

[SHA256SUMS.txt](https://github.com/AkshatNaruka/trexoo-tools/releases/download/v2.0.0/SHA256SUMS.txt)

## Website

Next.js 15 app in this repo. Routes: `/` studio, `/products` catalog, each tool
at `/<slug>`, `/downloads` free download index.

```bash
pnpm install && pnpm dev      # http://localhost:3000
pnpm build && pnpm start
```
