# Design System: Trexoo (Engineered from Apple.com & NotchBay)
**Project References:** `https://apple.com/mac/`, `https://apple.com/iphone-16-pro/`, `http://notchbay.com/`

---

## 1. Visual Theme & Atmosphere
* **Aesthetic Philosophy:** Cinematic Apple hardware and software presentation. Pure focus on native craft, industrial precision, specular glass reflections, and physical micro-interactions.
* **Atmosphere:** Deep obsidian canvas (`#000000` / `#050505`) paired with micro-hairline borders (`rgba(255, 255, 255, 0.1)`), realistic device frame props (MacBook Pro Liquid Retina XDR and Dynamic Island), and high-resolution product imagery.
* **Mood:** Sophisticated, authoritative, tactile. Software that feels like physical Apple hardware—fast, permanent, and private.

---

## 2. Color Palette & Functional Roles
* **Pitch Void Black (`#000000`):** The primary canvas and root background.
* **Apple Space Black (`#080808` / `#0d0d0e`):** Elevated surfaces for device frames, floating notch bars, and modal sheets.
* **Apple Dark Titanium (`#1a1a1e`):** Subtle glass cards, interactive toggles, and border outlines.
* **Stark Signal White (`#ffffff`):** Display headlines, active icons, primary button pills, and illuminated characters.
* **Specular White Gradient:** Subtle 45° glass reflection highlights (`linear-gradient(115deg, rgba(255,255,255,0.06) 0%, transparent 40%)`).
* **Subtle Slate Text (`rgba(255, 255, 255, 0.65)`):** Explanatory prose and secondary metadata.
* **Apple Accents:**
  * **Emerald Green (`#30d158` / `#10b981`):** Active network sockets, offline status indicators, and battery rings.
  * **Electric Cyan (`#38bdf8` / `#29c6be`):** JSON keys, AST connections, and disk storage sectors.
  * **Crimson Red (`#ff453a` / `#f43f5e`):** Process termination triggers and system cache warnings.
  * **Amber Orange (`#ff9f0a` / `#f59e0b`):** Docker VM overlays and warning pills.

---

## 3. Typography Architecture (Apple Editorial)
* **Display & Hero Headings:**
  * **Primary Sans:** `-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif`.
  * **Editorial Serif Accent:** `"Instrument Serif", Georgia, serif` in italic weight 400.
  * **Scale:** `clamp(2.8rem, 6.2vw, 4.8rem)`.
  * **Tracking:** Tight negative tracking (`-0.035em` to `-0.05em`).
  * **Rhythm:** Pairing bold modern Sans with elegant Italian Serif italics creates editorial prestige (e.g. *"Software for what you build, <span class="serif">crafted with sovereignty.</span>"*).
* **Body Text:**
  * Family: `"SF Pro Text", -apple-system, BlinkMacSystemFont, "Inter", sans-serif`.
  * Tracking: `-0.01em`, line-height `1.65`.
* **Monospace Badges & Telemetry:**
  * Family: `"SF Mono", Menlo, Monaco, monospace`.
  * Style: Uppercase, letter-spacing `0.08em`, font-size `11px`.

---

## 4. Hardware Props & Photographic Assets
* **MacBook Pro Liquid Retina XDR Enclosure:**
  * Aluminum chassis rim with subtle dark metallic bevel.
  * Display screen with true 16:10 aspect ratio and rounded top corners (`border-radius: 12px 12px 0 0`).
  * Hardware camera notch with centered lens reflection (`box-shadow: inset 0 0 2px rgba(140, 175, 235, 0.5)`).
  * Glass specular reflection gradient sweeping across the display glass.
* **Real Tool UI Mockups (Never Blank Placeholders):**
  * **SpaceEX:** Sunburst disk radar with multi-layered sector arcs (Applications, System Caches, Docker Layers, Media) and storage statistics.
  * **PortPilot:** Real-time macOS socket list with PID numbers, memory meters, and live kill actions.
  * **Notchly:** MacBook notch expanding into a live Dynamic Island activity with music waveforms, countdown timer, and AirPods battery ring.
  * **JSONLens:** Dark mode IDE inspector with collapsible AST tree, syntax coloration, and 0-telemetry badge.

---

## 5. Scroll Animations & Kinetic Physics (Apple / NotchBay)

### A. Dynamic Island Navigation Bar
* **Resting State:** Floating top-center notch bar with full links and brand emblem.
* **Scrolled State (`window.scrollY > 60px`):** Contracts smoothly into `.nav-compact` (width drops, navigation links fade, single hairline divider appears between brand and action button).
* **Aura Dome (`#navGlow`):** Sub-pixel gradient dome (`radial-gradient`) hanging behind the notch, breathing with `animation: naura 7s infinite alternate`.

### B. Scroll-Driven Character Lighting (`.ch.lit`)
* Large statement text begins in faint slate (`rgba(255, 255, 255, 0.16)`).
* As the user scrolls through the section, words progressively illuminate to 100% pure white (`#ffffff`), locking reader attention to the manifesto.

### C. Expanding Cinematic Slabs
* Division sections are built as 3 full-height wallpaper slabs rather than repetitive small square boxes.
* Hovering or tapping a slab expands it (`flex: 3.2 1 0`) while other slabs smoothly compress (`flex: 0.8 1 0`) using Apple spring easing (`cubic-bezier(0.4, 0, 0.2, 1)`).

### D. Blur-to-Focus Reveal (`.reveal.in`)
* Elements enter viewport with initial `opacity: 0; transform: translateY(20px); filter: blur(8px);`.
* Once in view, they transition smoothly to `opacity: 1; transform: none; filter: none;` with zero jarring snapping.

### E. Tactile Button Physics
* Hover: `transform: translateY(-2px);` with elevated diffuse shadow.
* Active: `transform: translateY(0) scale(0.98);` giving physical tactile feedback upon click.
* Full reduced-motion safety (`@media (prefers-reduced-motion: reduce)`).
