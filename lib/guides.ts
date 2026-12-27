/**
 * Answers to questions people search for. Every guide solves the problem without our app first.
 * Blocks: text, a heading, steps, or a command to copy.
 */
export type Block = { p: string } | { h: string } | { steps: string[] } | { command: string } | { list: string[] };

export interface Guide {
  slug: string;
  title: string;
  /** One or two sentences that already answer the question. */
  answer: string;
  blocks: Block[];
  app: string;
  /** What the app adds to the steps above. */
  why: string;
  /** A free page that helps right away. */
  free?: string;
  sources?: { name: string; url: string }[];
  date: string;
}

const DATE = "2026-12-28";

export const GUIDES: Guide[] = [
  {
    slug: "mac-system-data-too-large", date: DATE, app: "spaceex", title: "Why is System Data so large on my Mac?",
    answer: "System Data is where macOS counts every file that fits none of its other categories: caches, logs, what apps have saved, memory written to disk, backups of iPhones and more. It is not one thing you can delete, so the way to shrink it is to find out which part is large.",
    blocks: [
      { h: "Look at the usual suspects first" },
      { p: "In Finder, press ⌘ ⇧ G, paste one of these folders and press Return. Then press ⌘ I to see how large it is." },
      { list: ["~/Library/Caches: copies that apps make again when they need them.", "~/Library/Application Support/MobileSync/Backup: backups of your iPhone and iPad.", "~/Library/Developer: Xcode build files and simulators, often tens of gigabytes.", "~/Library/Containers and ~/Library/Application Support: what your apps have saved. Look inside, but do not empty them as a whole.", "~/.ollama and ~/.cache/huggingface: downloaded AI models."] },
      { h: "Restart your Mac" },
      { p: "When memory runs low, macOS writes parts of it to the disk. A restart gives most of that space back. This takes a minute and is always safe." },
      { h: "Check for local snapshots" },
      { p: "Time Machine keeps snapshots on your own disk for about a day. macOS deletes them by itself when space is short. This command lists them:" },
      { command: "tmutil listlocalsnapshots /" },
      { h: "See your largest folders in Terminal" },
      { p: "This lists the 20 largest folders in your Library. It can take a few minutes." },
      { command: "du -xhd 2 ~/Library 2>/dev/null | sort -hr | head -20" },
      { h: "What to leave alone" },
      { p: "Do not delete anything in /System or /private by hand, and do not empty Application Support or Containers as a whole. Apps keep your work there." }
    ],
    why: "SpaceEX does this for the whole disk. It splits System Data into named parts, shows what comes back by itself, and moves things to the Trash only after you have looked. Scanning is free.",
    sources: [{ name: "Apple: Free up storage space on Mac", url: "https://support.apple.com/en-us/102624" }]
  },
  {
    slug: "photo-smaller-than-50kb", date: DATE, app: "imageshrink", free: "compress-photo-to-50kb", title: "How to make a photo smaller than 50 KB",
    answer: "Make the picture smaller in pixels first, then lower the JPEG quality until the file is under the limit. For a passport photo on a form, about 400 pixels wide is usually enough.",
    blocks: [
      { h: "In your browser" },
      { p: "Our free page does both steps for you. Choose the photo, type the limit and save. The photo stays on your computer." },
      { h: "On a Mac with Preview" },
      { steps: ["Open the photo in Preview.", "Choose Tools, then Adjust Size, and set the width to 400 pixels.", "Choose File, then Export, and pick JPEG.", "Move the quality slider to the left until the file size below it is under your limit.", "Save it under a new name, so you keep the original."] },
      { h: "In Terminal" },
      { p: "This makes a copy that is 400 pixels on its longest side, with a quality of 60." },
      { command: "sips -s format jpeg -s formatOptions 60 -Z 400 photo.jpg --out photo-small.jpg" },
      { h: "If the form still refuses it" },
      { list: ["Check whether the form wants JPG and not PNG or HEIC.", "Check whether it also asks for a certain width and height.", "Some forms count 1 KB as 1,000 bytes and others as 1,024. Stay a little below the limit."] }
    ],
    why: "ImageShrink does this for a whole folder at once and always finds the best quality that fits. It does the same for videos and PDFs."
  },
  {
    slug: "port-3000-already-in-use-mac", date: DATE, app: "portpilot", title: "Port 3000 is already in use on a Mac: how to free it",
    answer: "Another program is still listening on that port, usually a development server you forgot. Find its process number with lsof and ask it to stop with kill.",
    blocks: [
      { h: "Find out who is using it" },
      { command: "lsof -nP -iTCP:3000 -sTCP:LISTEN" },
      { p: "The second column, PID, is the process number." },
      { h: "Ask it to stop" },
      { p: "This lets the program clean up before it goes. Put your number in place of 12345." },
      { command: "kill 12345" },
      { h: "Only if it keeps running" },
      { p: "This stops it at once. A database can lose its last changes this way, so try the gentle way first." },
      { command: "kill -9 12345" },
      { h: "If it is port 5000 or 7000" },
      { p: "On recent versions of macOS that is often the AirPlay Receiver, not your own server. Turn it off in System Settings, under General, AirDrop & Handoff, or use another port." },
      { h: "Or use another port" },
      { p: "Many development servers accept one when you start them:" },
      { command: "PORT=3001 npm run dev" }
    ],
    why: "PortPilot lists every server in the menu bar with the name of its project, and stops the right one with a click. It asks politely first."
  },
  {
    slug: "qr-code-without-expiration", date: DATE, app: "qrforge", free: "qr-code-generator", title: "How to make a QR code that does not expire",
    answer: "Use a static code. It holds your own link, so nothing sits in between that could be switched off. Codes that expire are dynamic ones: they hold the address of the website that made them.",
    blocks: [
      { h: "How to tell which kind you have" },
      { steps: ["Scan the code with your phone, but do not open the link yet.", "Read the address it shows.", "If it is your own website, the code is static and does not expire.", "If it is a short address you do not know, the code depends on that service."] },
      { h: "When a dynamic code is the better choice" },
      { p: "If you must count scans, or change where a printed code leads, you need a dynamic code and somebody who keeps it running. You can also do that yourself: print a link on your own website, such as example.com/menu, and send that page wherever you like." },
      { h: "Before you print" },
      { list: ["Scan the code from a printed page, not only from the screen.", "Leave the empty border around it. It is part of the code.", "Print it at least 2 cm wide, and larger if people stand further away.", "Keep the squares darker than the background."] }
    ],
    why: "QRForge makes static codes only, reads each one back to prove that it works, and saves them for print."
  }
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
