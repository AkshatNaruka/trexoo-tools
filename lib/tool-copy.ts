/**
 * What each product page says. One rule: only state what the shipped app does.
 * When an app changes, change its entry here in the same commit.
 */
export interface ToolCopy {
  /** The job, in one line. Used as the page heading and in lists. */
  headline: string;
  /** One or two sentences under the heading. */
  lead: string;
  /** Accent taken from the app's own window. */
  accent: string;
  features: { title: string; text: string }[];
  /** What it does not do, so nobody buys the wrong tool. */
  limits: string[];
  /** Questions only this tool gets asked. */
  faqs?: { question: string; answer: string }[];
  /** Free tier with offline Pro key upgrade, or one-time purchase with no free download. */
  accessModel: "free-pro" | "paid-only";
  /** Summary of what stays free (for Free + Pro apps). */
  freeSummary?: string;
  /** Summary of what the one-time Pro key unlocks (for Free + Pro apps). */
  proSummary?: string;
  version: string;
  os: string;
  /** The live demo on the page, when a browser can run one. */
  demo?: "json" | "hash" | "time" | "subnet" | "diff" | "dates" | "margin" | "shrink" | "qr";
  /** What the main picture shows, for people who cannot see it. */
  pictureAlt: string;
}

const MAC = "macOS 13 or later, Apple silicon or Intel";
const paid = { accessModel: "paid-only" as const, version: "3.1.0", os: MAC };

export const TOOL_COPY: Record<string, ToolCopy> = {
  portpilot: {
    ...paid,
    version: "2.2.0",
    headline: "See what is using a port, and stop it",
    lead: "PortPilot sits in the menu bar and lists every server on your Mac by project name. Stop one with a click instead of hunting for its process number.",
    accent: "#1f7a98",
    pictureAlt: "The PortPilot window listing ports 3000 to 11434 with the project, the program and a Stop button for each.",
    features: [
      { title: "Project names, not just “node”", text: "Each server shows the folder it was started in, so you know which of three node processes is the shop." },
      { title: "Asks before it forces", text: "Stop asks the program to quit, so it can clean up. If it stays, a Force quit button appears." },
      { title: "Is 3000 free?", text: "Type a number to find out. Pin the ports you use most and see them at the top." },
      { title: "Who can reach it", text: "See which servers are open to your whole network and which only answer this Mac." },
      { title: "Open it in the browser", text: "One click opens localhost on the right port." },
      { title: "Quiet when closed", text: "It only looks for ports while its menu or window is open." }
    ],
    limits: [
      "Shows programs started by you. macOS hides those of other users and of the system administrator.",
      "Shows what is listening, not the traffic itself."
    ]
  },
  spaceex: {
    accessModel: "free-pro",
    freeSummary: "Scan your disk, inspect System Data, find duplicates and leftovers, and view the cleanup plan for free.",
    proSummary: "Move selected files and app leftovers to the Trash, undo cleanups, and export Markdown reports.",
    version: "3.1.1",
    os: MAC,
    headline: "See what is filling up your Mac",
    lead: "SpaceEX scans your disk, tells you in plain words what everything is, and shows what you can do without. Looking is free. You need a key only when you want it to clean.",
    accent: "#3972c8",
    pictureAlt: "SpaceEX showing the free space, a colored bar of what uses the disk, and a list from developer files to downloads.",
    features: [
      { title: "What is System Data?", text: "macOS shows one large gray bar. SpaceEX splits it into caches, what apps have saved, memory on disk and more, each with its size." },
      { title: "Rings you can walk through", text: "The largest folders are the widest. Click one to go in and the middle to go back." },
      { title: "Says what comes back", text: "Xcode build files, package caches and old node_modules are listed apart from your own files, with a sentence about each." },
      { title: "Finds AI models and old installers", text: "Also iPhone backups, simulators, and large files you have not changed in a year." },
      { title: "Removes apps with their leftovers", text: "Lists the settings and caches an app keeps in your Library, and when you last opened it." },
      { title: "Real duplicates", text: "Reads the files themselves, not the names. Copies that already share their space are left out, because deleting them frees nothing." },
      { title: "What grew since last time", text: "Every scan is remembered on your Mac, so you see which folder ate 18 GB this week." },
      { title: "Nothing is gone at once", text: "You look over a list first. Then it all goes to the Trash, and one click puts everything back." },
      { title: "Guided plan and report", text: "Get an ordered plan (safe caches first, personal files to review, Trash-first), save a Markdown report with sizes and paths, and see Docker, OrbStack and Time Machine snapshot notes without touching them." }
    ],
    limits: [
      "It is a storage tool. It does not look for viruses and does not speed up your Mac.",
      "It does not clean by itself or on a schedule. You choose every time.",
      "It does not delete Docker/OrbStack data or Time Machine snapshots; it shows the commands and asks you to use those tools.",
      "Mail, Messages and Photos stay closed until you turn on Full Disk Access in System Settings."
    ],
    faqs: [
      { question: "How is this different from the free SpaceEX on GitHub?", answer: "The free one is an older web version with many ways to draw a disk. This is a new app, written for the Mac. It explains what each part is, tells you what comes back by itself, removes apps with their leftovers, shows what grew, and can put everything back." },
      { question: "Can it delete something important?", answer: "It refuses to touch macOS itself, your keychains, SSH keys, Mail, Messages, iCloud files and the inside of photo libraries. Everything else goes to the Trash, never straight to nothing, so you can take it back." },
      { question: "Why does the free space not change right away?", answer: "Things in the Trash still take space. The space is free once you empty the Trash." }
    ]
  },
  devset: {
    accessModel: "paid-only",
    version: "",
    os: MAC,
    headline: "Six small tools for people who build software",
    lead: "PortPilot, JSONLens, TextDiff, Timestamp, HashCheck and SubnetMate together, for less than half of what they cost one by one.",
    accent: "#4d69da",
    pictureAlt: "",
    features: [
      { title: "PortPilot", text: "Shows which project is using port 3000, and stops it." },
      { title: "JSONLens", text: "Reads, checks and formats JSON, and turns it into Swift or TypeScript types." },
      { title: "TextDiff", text: "Compares two texts and marks the words that changed." },
      { title: "Timestamp", text: "Turns any timestamp into a date, in every format and in your cities." },
      { title: "HashCheck", text: "Tells you whether a download is the real one." },
      { title: "SubnetMate", text: "Plans networks, with the addresses each cloud keeps for itself." }
    ],
    limits: ["Each app has its own key, so you paste six keys once.", "New apps we make later are not part of the set."]
  },
  jsonlens: {
    accessModel: "free-pro",
    freeSummary: "Format, minify, validate, inspect the outline, query with JSONPath, read JSONC/NDJSON, and generate Swift or TypeScript types.",
    proSummary: "Redact sensitive keys, compare two documents semantically, generate and validate JSON Schemas, and export query results as CSV.",
    version: "3.2.0",
    os: MAC,
    headline: "Read, fix and format JSON on your Mac",
    lead: "Paste a response and see it as a clean outline. If something is wrong, JSONLens tells you the line and what is missing.",
    accent: "#4d69da",
    demo: "json",
    pictureAlt: "JSONLens with formatted JSON on the left and a collapsible outline of keys and values on the right.",
    features: [
      { title: "Errors you can act on", text: "Shows the exact line and column, with a sentence about what is wrong." },
      { title: "Your data stays exact", text: "Keeps the order of keys and every digit. 9.00 stays 9.00, and long IDs are not rounded." },
      { title: "Swift and TypeScript types", text: "Turns a sample response into types you can paste into your project." },
      { title: "Find and copy a path", text: "Filter by key or value, then copy the path to it." },
      { title: "Large files", text: "Checks in the background, so typing stays smooth in big documents." },
      { title: "Works without internet", text: "Customer records and tokens never leave your Mac." },
      { title: "Query with JSONPath", text: "Pull out values with $.items[*].sku, $..price, slices and filters like [?(@.price > 10)], then copy them as JSON or CSV." },
      { title: "Check against a JSON Schema", text: "Paste a schema or make one from your document. See every mismatch with its path, including local $ref definitions." },
      { title: "JSONC and JSON Lines", text: "Allow comments and trailing commas, or paste NDJSON and read every document. Format and minify both." },
      { title: "Compare two versions", text: "Paste a second document and see an exact semantic diff by path. Key order and 9.0 versus 9 are ignored." },
      { title: "Redact before sharing", text: "Pick object keys to hide (email, token and other likely-private keys are pre-selected), preview values replaced with [redacted] at any depth, then copy or save the result. Your original text stays untouched." }
    ],
    limits: ["Strict JSON is the default; comments, trailing commas and JSON Lines are read when you turn on or paste them.", "Schema checks cover common keywords and local $ref; remote schemas are never fetched automatically.", "JSONPath covers paths, wildcards, slices, recursive keys and simple filters, not the whole specification.", "Redaction matches key names case-insensitively at any depth; it does not detect personal data inside free text or values under unrelated keys."]
  },
  hashcheck: {
    ...paid,
    version: "3.2.0",
    headline: "Check that a download is the real one",
    lead: "Drop a file and paste the checksum from the download page. HashCheck tells you whether they match.",
    accent: "#2e7d6b",
    demo: "hash",
    pictureAlt: "The HashCheck window turned green, with a large seal and the words “It matches” above the SHA-256 of a file.",
    features: [
      { title: "A yes or no you cannot miss", text: "The whole window turns green or red, with the answer in large words. You never compare 64 characters by eye." },
      { title: "Works out the type", text: "Paste SHA-256, SHA-512, SHA-384, SHA-1 or MD5. It knows which one it is." },
      { title: "Big files are fine", text: "Reads in small pieces, shows progress and can be cancelled." },
      { title: "Text too", text: "Switch to Text to get the checksums of anything you type." },
      { title: "Check a whole folder", text: "Paste a SHA256SUMS file or make one from a folder, and see every match, change and missing file at once. Handy for releases and downloads." },
      { title: "Inspect a release", text: "Drop an app, zip or DMG to see its SHA-256, bundle id, version, architectures, minimum macOS, code signature, hardened runtime, Gatekeeper verdict and archive contents in one place." },
      { title: "Compare two releases", text: "Load an older and a newer SHA256SUMS file to see which files were added, removed or changed, with the old and new hashes and a copyable report." }
    ],
    limits: ["A matching checksum proves the file is the same one the page describes. It is not a virus scan.", "Manifest mode reads the usual sha256sum and BSD checksum files for SHA-256, SHA-512, SHA-384, SHA-1 and MD5.", "Release inspection hashes a disk image but does not mount it; zip contents are listed without opening files.", "Manifest comparison uses the hashes listed in the two manifests; it does not download or inspect the files themselves."]
  },
  timestamp: {
    ...paid,
    version: "3.1.0",
    headline: "Turn any timestamp into a date you can read",
    lead: "Paste a number from a log or a date from an email. Timestamp works out what it is and shows it in every format you need.",
    accent: "#b85421",
    demo: "time",
    pictureAlt: "Timestamp showing 17:30:00 in large numbers, day and night strips for Kolkata, Los Angeles, London and Tokyo, and formats to copy.",
    features: [
      { title: "One box for everything", text: "Seconds, milliseconds, microseconds, nanoseconds, ISO 8601, database and email dates." },
      { title: "Copy any format", text: "Eight formats, each with its own copy button." },
      { title: "Day and night in your cities", text: "Each city gets a strip with its night, morning and working hours. Drag along it to find a time that suits everyone." },
      { title: "Step through time", text: "Jump an hour or a day, or to the start and end of the day." },
      { title: "Batch from a log", text: "Paste many lines and Timestamp finds ISO dates, email dates and 10 to 19 digit epoch numbers inside them. Copy the whole table as CSV." },
      { title: "Developer stamps", text: "Paste a UUIDv7, ULID, Snowflake ID, Windows FILETIME, Excel serial date or Chromium/WebKit timestamp and read it as a date. A number can be shown as each format it fits." },
      { title: "Daylight saving warnings", text: "When a local date and time falls in a DST gap or happens twice, Timestamp says so before you rely on it." },
      { title: "Duration between two times", text: "Enter two timestamps or dates and get the exact days, hours, minutes and seconds between them." }
    ],
    limits: ["Dates without a time zone are read in your own time zone.", "Batch mode reports lines with a recognisable date or epoch; short numbers in a log are not guessed.", "Developer stamps are decoded automatically where the shape is clear. Snowflake IDs use Discord’s epoch; other systems use different epochs and can give a different date."]
  },
  subnetmate: {
    ...paid,
    version: "3.1.0",
    headline: "Plan IPv4 networks without the mental math",
    lead: "Type an address and drag the slider. See the usable range, the mask and how many devices fit, then split it into smaller networks.",
    accent: "#336bc7",
    demo: "subnet",
    pictureAlt: "SubnetMate showing 1,022 usable addresses in 10.20.0.0/22, a strip of its bits, and four blocks for the networks inside it.",
    features: [
      { title: "Split a network", text: "Divide it into equal parts, see each one as a block, and copy the whole list." },
      { title: "Knows AWS, Azure and Google Cloud", text: "Takes off the addresses each cloud keeps for itself, so the count is right." },
      { title: "See the bits", text: "A strip shows which bits name the network and which number the devices." },
      { title: "Any way of writing it", text: "10.20.0.0/22 or 10.20.0.0 255.255.252.0. Both work." },
      { title: "Plan mixed subnet sizes (VLSM)", text: "List each subnet and host count. It packs them largest first, counts cloud reserved addresses, shows every range and lists the free space left." },
      { title: "Export deployable plans", text: "Turn a VLSM plan into AWS Terraform, CloudFormation JSON or a Markdown plan with one click, ready to review or commit." },
      { title: "Summarise and IPv6", text: "Merge overlapping or neighbouring IPv4 CIDRs into the smallest list. Calculate IPv6 networks, expanded forms, address counts and equal splits." }
    ],
    limits: ["IPv4 planning, summarisation and VLSM; IPv6 has a calculator and equal splitting, not VLSM.", "VLSM plans whole subnets of fixed sizes; it does not split the leftover space into non-aligned ranges.", "Terraform and CloudFormation exports target AWS VPC subnets; IPv6 splitting works inside the lower 64 bits of a /64 or larger prefix."]
  },
  textdiff: {
    accessModel: "free-pro",
    freeSummary: "Compare two plain texts side by side or in one column, ignore case or whitespace, and copy or save a unified patch.",
    proSummary: "Compare folders, diff JSON by meaning, diff CSV rows by key, use the Merge workspace, and save standalone HTML reports.",
    version: "3.2.0",
    os: MAC,
    headline: "See exactly what changed between two texts",
    lead: "Paste two versions of a contract, a config or some code. TextDiff marks the changed words, not only the changed lines.",
    accent: "#278150",
    demo: "diff",
    pictureAlt: "TextDiff showing 3 lines added, 2 removed and 44% alike, above two versions of an agreement with the changed words highlighted.",
    features: [
      { title: "Changed words stand out", text: "30 days became 45 days. You see the number, not two long lines." },
      { title: "The size of the change first", text: "Lines added, lines removed and how alike the texts are, in large numbers. The detail is below, side by side or in one column." },
      { title: "Ignore the noise", text: "Leave out differences in spaces or capital letters." },
      { title: "Makes a patch", text: "Save the changes as a patch file that works with git apply." },
      { title: "Compare folders", text: "Choose two folders and see every added, removed and changed file with sizes. Open any text file's diff with one click." },
      { title: "Share an HTML report", text: "Save a standalone page with the summary and coloured changes that anyone can open, no app needed." },
      { title: "Compare JSON by meaning", text: "Switch to JSON to ignore key order and formatting and see only paths whose value changed, was added or was removed." },
      { title: "Compare CSV tables", text: "Switch to CSV to match rows by their key column and list only added, removed or changed rows and cells, regardless of row order." },
      { title: "Merge changes your way", text: "For each changed block choose Keep original or Take changed, edit the merged text if needed, then copy or save it. Take all or keep all is one click." }
    ],
    limits: ["Text and folder modes compare plain UTF-8 files. JSON and CSV modes compare data, not Word or PDF files.", "Merge works on plain text line changes with two versions; it does not merge three versions or a Git base file."]
  },
  datecalc: {
    ...paid,
    version: "3.1.0",
    headline: "Count working days between two dates",
    lead: "Pick two dates, or add days to one. DateCalc leaves out weekends and the holidays you add.",
    accent: "#c5445a",
    demo: "dates",
    pictureAlt: "DateCalc showing 61 working days, with a calendar of January to March 2027 that marks working days, weekends and holidays.",
    features: [
      { title: "Your working week", text: "Monday to Friday, Sunday to Thursday, or any days you choose." },
      { title: "See every day that counts", text: "A calendar shows working days, weekends and holidays. Click a day to mark it as a holiday. It is remembered and left out." },
      { title: "Add or take away days", text: "Find the date 10 working days from now." },
      { title: "The details", text: "Calendar days, weeks, months and ISO week numbers, each ready to copy." },
      { title: "Working-hour deadlines", text: "Set your work start and end times, then add working hours. It lands on the exact minute and skips weekends and holidays." },
      { title: "Holiday presets and calendar files", text: "Start with fixed national holidays for India, the US or the UK, import all-day events from an .ics calendar or a YYYY-MM-DD list, and export your holidays as .ics." }
    ],
    limits: ["Holiday presets cover fixed national days only. Regional, religious and movable holidays vary and are not complete official calendars; add them yourself or import a calendar.", "ICS import reads all-day events only; timed events are skipped.", "Deadlines work in one time zone: the one this Mac is set to."]
  },
  margincalc: {
    ...paid,
    version: "3.1.0",
    headline: "Know what you keep from every sale",
    lead: "Enter your cost and price. MarginCalc takes off tax, payment fees and discounts and shows the profit, margin and break-even point.",
    accent: "#1b8267",
    demo: "margin",
    pictureAlt: "MarginCalc showing $29.28 kept from every sale, a wide bar of cost, fee and profit, and what discounts would do.",
    features: [
      { title: "Start from what you know", text: "Your price, the margin you want or the markup you use. It works out the rest." },
      { title: "Fees included", text: "Choose a card fee or enter your own percentage and fixed amount." },
      { title: "What a sale really costs", text: "See how many more you must sell to earn the same at 10, 20, 30 and 50 percent off." },
      { title: "Break-even", text: "Enter your monthly costs to see how many sales cover them." },
      { title: "Compare checkout fees", text: "See what one sale keeps on Dodo Payments, Stripe, PayPal, Polar, Paddle, Gumroad, Etsy and the App Store, sorted by profit, and apply a rate with one click." },
      { title: "Tax included or added on top", text: "Put in VAT, GST or sales tax and choose whether your price already contains it. Tax comes out before profit, and the fee is estimated on what the customer is charged." }
    ],
    limits: ["Tax rates are entered per sale; MarginCalc does not file taxes or know local rules.", "One product at a time. It is not a spreadsheet.", "Fee presets are published base rates for US cards; international surcharges and taxes vary."]
  },
  qrforge: {
    accessModel: "free-pro",
    freeSummary: "Create single static Link, Wi-Fi, or Contact QR codes, check scan-back, and export or copy as PNG.",
    proSummary: "UPI payment codes, centre logos with scan verification, SVG and PDF export, batch SVG+PNG folders, and verified A4 sticker print sheets.",
    version: "3.2.0",
    os: MAC,
    headline: "Make QR codes that never expire",
    lead: "Create codes for links, Wi-Fi, contact cards and UPI payments. QRForge reads each one back to check that it works before you print it.",
    demo: "qr",
    accent: "#3d6175",
    pictureAlt: "QRForge with a large QR code for a menu link, six color pairs to choose from and the words “Read back and correct”.",
    features: [
      { title: "Checked before you print", text: "Each code is scanned back on your Mac. If your colors make it unreadable, you find out now." },
      { title: "Sharp at any size", text: "Save as SVG or PDF for print, or PNG up to poster size." },
      { title: "Your colors and shape", text: "Start from six color pairs that scan well or pick your own, in squares or dots." },
      { title: "No middleman", text: "The link is inside the code itself. No short link, no account, nothing that can be switched off later." },
      { title: "Batch codes in one go", text: "Paste name and payload lines and save every code as SVG and 1024px PNG in one folder, using the same colours and shape." },
      { title: "Sticker print sheets", text: "Turn a batch into an A4 PDF sheet with cut guides and a label under each code. Pick 2–6 columns and 4–10 rows per page. Skipped or overlong rows are reported by line number before writing, and every cell on the finished PDF is scanned back." },
      { title: "UPI payment codes", text: "Build a UPI link with payee ID, name and optional amount and note for Indian payment apps. Leave the amount empty to let the payer choose." },
      { title: "Centre logo with a scan check", text: "Choose a PNG or JPEG logo, pick Quartile or High repair, and QRForge shows it in the middle with a clear pad. The finished picture is scanned back, so you know before printing if the logo makes it unreadable. Logo appears in PNG, SVG, PDF, batch files and sticker sheets." }
    ],
    limits: ["Because nothing sits in between, you cannot count scans or change the link after printing.", "Logo images are used for the current session only and are not saved in the app. Choose a small central logo and use Quartile or High repair.", "Batch mode reads one code per line: name and payload, separated by a comma or tab, or just the payload.", "UPI codes open a payment request in the payer’s app; QRForge does not confirm or process payments.", "Print sheets are saved as PDFs for your printer; the app does not print directly, and a software scan check does not replace testing a printed sheet with a phone."]
  },
  imageshrink: {
    accessModel: "free-pro",
    freeSummary: "Compress one photo at a time to an exact byte limit, compare before and after, and strip hidden metadata.",
    proSummary: "Batch compress folders, videos, form and passport pixel presets, Upload Checklists with verification, watched folders, and photo-to-PDF export.",
    version: "3.3.0",
    os: MAC,
    headline: "Get any photo or video under the size limit",
    lead: "The form says “200 KB at most”. Type the limit, drop your files, and ImageShrink makes each one fit with the best quality that size allows.",
    accent: "#177f7c",
    demo: "shrink",
    pictureAlt: "ImageShrink saying “All of them fit” in large words, with a before and after view of a photo, and six photos under 200 KB and a video below it.",
    features: [
      { title: "An exact limit, not a guess", text: "Choose 50 KB, 200 KB, 1 MB or type your own. It lowers the quality first and the number of pixels only when it has to." },
      { title: "Videos too", text: "Make a clip fit 10 MB for an email or a chat. It is saved as an MP4 that plays everywhere." },
      { title: "One PDF under a limit", text: "Put all your photos in one PDF and say how large it may be." },
      { title: "Watch a folder", text: "While ImageShrink is open, every new screenshot or photo in the folder is made small by itself." },
      { title: "Compare before you save", text: "Drag across the photo to see the original on one side and the small one on the other." },
      { title: "Removes hidden details", text: "Shows what it found, such as the place and the camera, and leaves it out." },
      { title: "Many at once", text: "Drop a hundred files or a folder. You see at once which ones fit." },
      { title: "Originals stay as they are", text: "New files end in “-small”. Nothing is ever replaced." },
      { title: "Form and photo presets", text: "Pick an upload limit or a document size such as India passport 35×45 mm (413×531 px), UK/Schengen, US passport 2×2 in or a profile square. Photos are turned upright, cropped from the centre and fitted to the exact pixels and byte limit." },
      { title: "Upload checklists with verification", text: "Save required slots such as Portrait, Signature and Document with exact pixel, byte and naming rules. Drop an applicant folder, adjust crops, flag missing or duplicate files, and verify every exported file back from disk." }
    ],
    limits: ["Cannot save WebP, because macOS cannot write it.", "Watching a folder stops when you quit the app.", "A long video cannot fit in a few megabytes and still look good. ImageShrink tells you when a limit is too small.", "Photo presets match dimensions and size only; they do not check head position, background or each authority's acceptance rules.", "Checklists store rules only, never customer files or names; manual crop review stays separate from mechanical checks."],
    faqs: [
      { question: "Does it lower the quality?", answer: "Yes, as little as the limit allows. A file that already fits is not made worse. Drag across the preview to check it before saving." },
      { question: "Is 200 KB counted as 200,000 or 204,800 bytes?", answer: "As 200,000, like Finder does. That is the smaller of the two, so the file passes either way." }
    ]
  },
  images2pdf: {
    ...paid,
    version: "3.1.0",
    headline: "Turn photos and scans into one PDF",
    lead: "Drop in receipts, scans or photos, drag them into order and save a single PDF. Text stays sharp because pictures keep their full resolution.",
    accent: "#a86214",
    pictureAlt: "Images2PDF with six pages laid out in order, and choices for paper, margin and password.",
    features: [
      { title: "See the pages first", text: "Every page is shown as it will print. Drag to reorder, turn or remove." },
      { title: "Full quality or a small file", text: "Keep every pixel for print, or make a small file for email." },
      { title: "A4, US Letter or no paper at all", text: "Pages can also take the exact shape of each picture." },
      { title: "Lock it", text: "Add a password that is needed to open the PDF." },
      { title: "Add existing PDFs", text: "Drop PDFs with photos and scans. Every PDF page can be reordered and turned, and keeps its original vector text." },
      { title: "Fit a size limit", text: "Choose under 1, 2, 5, 10 or 20 MB. Photo pages are reduced to fit; PDF pages keep their original size." }
    ],
    limits: ["It does not recognise text in scans.", "PDF pages keep their original size and cannot be shrunk by the file size limit; only image pages are reduced.", "It combines and orders pages. It does not split a PDF into separate files or edit text inside one."]
  },
  captionwala: {
    accessModel: "paid-only",
    version: "1.1.0",
    os: "macOS 26 or later, Apple silicon",
    headline: "Hinglish captions for your videos",
    lead: "Speak the way you normally do. CaptionWala writes it as “photo ko yahan dalo”, in English letters, and puts it on the video. Your video never leaves your Mac.",
    accent: "#b83263",
    pictureAlt: "CaptionWala with an upright video, its Hinglish captions in a list and on a timeline, and choices for the look.",
    features: [
      { title: "Hindi and English in one sentence", text: "English words stay English. Hindi is written the way people type it." },
      { title: "Each word lights up as you say it", text: "Fifteen looks to start from. Change the font, color, size and place, and save your own." },
      { title: "Fix a word by typing", text: "Click a caption and correct it. Teach the dictionary your name or brand once." },
      { title: "Move, split and time them", text: "Drag captions on a timeline, or move them away from a face for part of the video." },
      { title: "Several videos at once", text: "Drop in a week of reels, give them the same look and export them together." },
      { title: "For your editor too", text: "Save an SRT, VTT or text file, or the captions alone on a clear background." }
    ],
    limits: [
      "It does not write full stops or commas in Hinglish.",
      "It gets most words right, not all. Loud music, noise and very fast talk lead to more mistakes, so read the captions before you post.",
      "It adds captions. It does not cut or join videos."
    ],
    faqs: [
      { question: "How accurate is it?", answer: "We tried it on 58 public recordings of people teaching in Hinglish. It got about 93 of every 100 words right. Your own voice, microphone and topic will differ. If it does not work on your Mac or match this page, write to us within 7 days." },
      { question: "Does it need the internet?", answer: "Only once, when macOS downloads Apple's speech files for your language. After that it works offline. Your video is not uploaded." },
      { question: "Can it do other languages?", answer: "Yes, every language Apple's speech recognition offers on your Mac, English included. We have only measured Hinglish." },
      { question: "Is it built on open source?", answer: "Yes. It grew from Captioner, a free and open source app by Stephen Robles. We added Hinglish as the starting point, a cleaner spelling of common Hindi words and our support. The MIT licence of Captioner comes with the app." }
    ]
  },
  glowcue: {
    accessModel: "free-pro",
    freeSummary: "Preview and simulate every status cue visually around the notch or top line.",
    proSummary: "Connect live Claude Code and Codex hooks, Terminal CLI cues, and keyboard, Caps Lock, and MagSafe hardware lights.",
    version: "1.0.0",
    os: "macOS 13 or later, Apple silicon",
    headline: "Status lights for your coding agents",
    lead: "GlowCue shows Claude Code and Codex activity around your MacBook notch — or as a short line at the top on Macs without one. Blue means working, amber means you need to respond, and green means done.",
    accent: "#986918",
    pictureAlt: "The GlowCue window while two agents are busy, with switches for the notch, keyboard, Caps Lock and MagSafe lights.",
    features: [
      { title: "Around the notch", text: "An outline on all three sides, with 12 effects. Macs without a notch get a short line at the top." },
      { title: "Real lights", text: "Keyboard backlight, Caps Lock and MagSafe, each with its own switch." },
      { title: "Claude Code and Codex", text: "Connect with one switch. The outline is shared when several are busy." },
      { title: "Your own cues", text: "Use it from any Terminal command or Shortcut." },
      { title: "Quiet hours", text: "Choose when it stays dark. Every light returns to normal when you quit." }
    ],
    faqs: [
      { question: "Does GlowCue need a MacBook with a notch?", answer: "No. On Apple silicon Macs without a notch, a short line appears at the top of the screen. Macs without a keyboard backlight, Caps Lock light or MagSafe port simply turn that switch off. GlowCue requires macOS 13 or later on Apple silicon." },
      { question: "Can I track a build or test run?", answer: "Yes. Run glowcue run npm test with the bundled command-line tool, or trigger your own cue from Shortcuts." },
      { question: "Do I need to install a helper?", answer: "Only the optional MagSafe light needs a privileged helper, and only MacBooks with a MagSafe light have that option. You can use the notch or the top line by itself." }
    ],
    limits: ["On Macs without a notch, the outline becomes a short line at the top of the screen.", "Keyboard backlight, Caps Lock and MagSafe switches are turned off on Macs that do not have that light; battery cues only run on a Mac with a battery. Those lights use interfaces Apple does not document, so a macOS update could stop one until GlowCue is updated."]
  }
};
