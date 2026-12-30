/**
 * Pages for people who are choosing between one of our apps and something well known.
 * Say plainly when the other one is the better choice. No prices or numbers of other makers, because they change.
 */
export interface AlternativeMeta {
  slug: string;
  competitorName: string;
  targetToolSlug: string;
  title: string;
  summary: string;
  chooseThem: string[];
  chooseUs: string[];
}

export const ALTERNATIVES: AlternativeMeta[] = [
  {
    slug: "cleanmymac", competitorName: "CleanMyMac", targetToolSlug: "spaceex",
    title: "SpaceEX or CleanMyMac?",
    summary: "CleanMyMac looks after many parts of a Mac. SpaceEX only shows what fills your disk and helps you remove it.",
    chooseThem: ["You want one app that also looks for malware and speeds things up.", "You prefer that the app decides what is safe to clean."],
    chooseUs: ["You want to see where your space went, and looking is free.", "You want to approve every file before it moves to the Trash.", "You build software and want to find package caches and AI models."]
  },
  {
    slug: "daisydisk", competitorName: "DaisyDisk", targetToolSlug: "spaceex",
    title: "SpaceEX or DaisyDisk?",
    summary: "Both show what is on your disk and both are paid for once. DaisyDisk has one polished map. SpaceEX also says what each part is and what comes back by itself.",
    chooseThem: ["You want one simple, beautiful map of your disk.", "You want to scan cloud storage."],
    chooseUs: ["You want to know what System Data is made of, in plain words.", "You also want to find duplicates and what removed apps left behind.", "You want to see what grew since the last scan, and to put things back with one click."]
  },
  {
    slug: "postman", competitorName: "Postman", targetToolSlug: "jsonlens",
    title: "JSONLens or Postman?",
    summary: "Postman sends requests to a server. JSONLens helps you read what came back.",
    chooseThem: ["You need to send requests, save them and share them with a team.", "You write tests for an API."],
    chooseUs: ["You already have the JSON and want to read, fix, query, validate against a schema, redact or diff it offline.", "You want no account and no sync.", "You want Swift or TypeScript types from a sample."]
  },
  {
    slug: "wireshark", competitorName: "Wireshark and lsof", targetToolSlug: "portpilot",
    title: "PortPilot, Wireshark or lsof?",
    summary: "Wireshark shows the traffic on a network. The lsof command lists open ports in Terminal. PortPilot shows which project is using a port and stops it.",
    chooseThem: ["You need to see what is being sent, not only who is listening. That is Wireshark.", "You are happy in Terminal and only do this now and then. That is lsof, which is free and already on your Mac."],
    chooseUs: ["You often hear that port 3000 is already in use.", "You want project names instead of process numbers.", "You want a program to close properly before it is forced."]
  },
  {
    slug: "cyberchef", competitorName: "CyberChef", targetToolSlug: "hashcheck",
    title: "HashCheck or CyberChef?",
    summary: "CyberChef is a free web page with hundreds of ways to convert data. HashCheck does one thing: it tells you whether a download is the real one.",
    chooseThem: ["You want to decode, encrypt or combine many steps.", "You want something free that runs in any browser."],
    chooseUs: ["You want a clear “It matches”, without comparing the letters yourself.", "You need to inspect an app or DMG for signature, notarization and Gatekeeper status, or compare two release manifests.", "Your files are many gigabytes and stay on your Mac."]
  },
  {
    slug: "epochconverter", competitorName: "EpochConverter", targetToolSlug: "timestamp",
    title: "Timestamp or EpochConverter?",
    summary: "EpochConverter is a free website that many developers know. Timestamp does the same job in a Mac app, with every format and your cities on one screen.",
    chooseThem: ["You convert a timestamp once in a while.", "You need code examples for many programming languages."],
    chooseUs: ["You read logs every day and want batch extraction or developer stamps like UUIDv7, ULID and FILETIME.", "You work with people in several time zones and want DST warnings and duration between two times.", "You want it to work without internet."]
  },
  {
    slug: "ilovepdf", competitorName: "iLovePDF", targetToolSlug: "images2pdf",
    title: "Images2PDF or iLovePDF?",
    summary: "iLovePDF is a website that edits, joins and converts PDFs. Images2PDF only turns pictures into a PDF, and does it on your Mac.",
    chooseThem: ["You need OCR or to split and edit existing PDFs heavily.", "You are not at your own computer."],
    chooseUs: ["Your scans show passports, contracts or bills that you do not want to upload.", "You want to add existing PDF pages alongside photos, reorder and rotate them, then set a file-size limit or password.", "You want to see and arrange the pages first."]
  },
  {
    slug: "imageoptim", competitorName: "ImageOptim", targetToolSlug: "imageshrink",
    title: "ImageShrink or ImageOptim?",
    summary: "ImageOptim is free and very good at squeezing pictures for websites without changing how they look. ImageShrink gets photos and videos under an exact limit, such as 200 KB.",
    chooseThem: ["You publish websites and want the last bit out of every PNG.", "You want something free."],
    chooseUs: ["A form or an email tells you how large the file may be.", "You also have videos, or need one small PDF.", "You want to compare the photo before and after.", "You want your originals left alone, with new files beside them."]
  },
  {
    slug: "subnetonline", competitorName: "Online subnet calculators", targetToolSlug: "subnetmate",
    title: "SubnetMate or an online subnet calculator?",
    summary: "Websites work well for a quick look. SubnetMate adds a slider, splitting, and the addresses each cloud keeps for itself.",
    chooseThem: ["You need one quick answer in a browser.", "You need full IPv6 VLSM planning; SubnetMate has an IPv6 calculator and equal splitting, not IPv6 VLSM."],
    chooseUs: ["You plan IPv4 networks on AWS with real cloud reserved addresses and export Terraform, CloudFormation or a Markdown plan.", "You split a network or summarise overlapping CIDRs and want the whole list to copy.", "You do not want to type a company’s network into a website."]
  },
  {
    slug: "bartender", competitorName: "Bartender", targetToolSlug: "notchly",
    title: "Notchly or Bartender?",
    summary: "They solve different problems. Bartender tidies the icons in your menu bar. Notchly puts music, files and your calendar in the notch.",
    chooseThem: ["You have too many menu bar icons and want to hide some."],
    chooseUs: ["You want to use the notch itself.", "You do not need to manage menu bar icons. Notchly does not do that."]
  },
  {
    slug: "online-diff-tools", competitorName: "Online diff tools", targetToolSlug: "textdiff",
    title: "TextDiff or an online diff tool?",
    summary: "Websites compare texts for free, but you paste your text into someone else’s page. TextDiff compares them on your Mac.",
    chooseThem: ["The text is not private and you compare rarely.", "You want to send someone a link to the result."],
    chooseUs: ["You compare contracts, configs, JSON or CSV that should stay with you.", "You want to see changed words, accept changes into a merged result, and save a patch or HTML report.", "You need to compare two folders file by file."]
  },
  {
    slug: "timeanddate-calculator", competitorName: "timeanddate.com", targetToolSlug: "datecalc",
    title: "DateCalc or timeanddate.com?",
    summary: "The website knows the public holidays of many countries. DateCalc has fixed national holiday presets and .ics import, and remembers your own working week and days off.",
    chooseThem: ["You want complete official holiday calendars for many countries filled in for you.", "You count days once in a while and do not need working-hour deadlines."],
    chooseUs: ["You plan with the same working week and days off every time.", "Your week is not Monday to Friday.", "You want to import an all-day .ics calendar and export your own holidays, offline."]
  },
  {
    slug: "online-margin-calculators", competitorName: "Online margin calculators", targetToolSlug: "margincalc",
    title: "MarginCalc or an online margin calculator?",
    summary: "Most websites work out margin from cost and price. MarginCalc also takes off payment fees, discounts and sales tax/VAT/GST and shows what a discount really costs you.",
    chooseThem: ["You need one number, once and do not need fees or tax."],
    chooseUs: ["You sell online and pay card fees.", "You need tax included in the price or added on top, with margin and markup solved.", "You compare checkout fees and want to know how many more you must sell."]
  },
  {
    slug: "qr-tiger", competitorName: "QR Tiger", targetToolSlug: "qrforge",
    title: "QRForge or QR Tiger?",
    summary: "QR Tiger makes codes that you can change and count later, because they pass through its website. QRForge puts your link directly in the code.",
    chooseThem: ["You need to count scans.", "You need to change where a printed code leads after it is printed."],
    chooseUs: ["You want codes that keep working whatever happens to the maker.", "You want a centre logo and a scan check before printing, plus UPI codes and A4 sticker sheets.", "You want to pay once, not every month."]
  },
  {
    slug: "jsonlens-vs-jq", competitorName: "jq and free web formatters", targetToolSlug: "jsonlens",
    title: "JSONLens or jq?",
    summary: "jq is a powerful free command-line filter for JSON. JSONLens is an offline Mac workbench for reading, fixing, checking, querying, redacting and comparing the same data without shell quoting.",
    chooseThem: ["You automate JSON in scripts or CI and already know jq syntax.", "You only need to filter JSON on a server or in Terminal."],
    chooseUs: ["You want to inspect a real API response as an outline and jump to errors by line.", "You need JSONC/NDJSON, schema validation with local $ref, JSONPath plus CSV export, semantic diff and key-based redaction in one window.", "You do not want customer data pasted into a website or passed through shell arguments."]
  },
  {
    slug: "hashcheck-vs-shasum", competitorName: "shasum and Terminal", targetToolSlug: "hashcheck",
    title: "HashCheck or shasum?",
    summary: "shasum is already on every Mac and is free. HashCheck wraps the same hashes in a clear answer and adds release inspection and manifest comparison.",
    chooseThem: ["You verify files in a build script and want no extra app.", "A terminal command like shasum -a 256 file.zip is all you need."],
    chooseUs: ["You want a one-screen “It matches” for a download and its checksum.", "You need to inspect an app, zip or DMG for signature, hardened runtime, notarization and Gatekeeper verdict.", "You verify a folder against SHA256SUMS and compare two releases by manifest."]
  },
  {
    slug: "textdiff-vs-diffchecker", competitorName: "Diffchecker", targetToolSlug: "textdiff",
    title: "TextDiff or Diffchecker?",
    summary: "Diffchecker is a quick web page for comparing text. TextDiff does the comparison on your Mac and goes further with folders, structured data, merge and patches.",
    chooseThem: ["You compare public text once in a while and want a shareable link.", "You are on a computer where you cannot install an app."],
    chooseUs: ["Your contracts, configs, logs or code should stay offline.", "You need changed-word highlighting, JSON/CSV semantic diff, two-version merge, folder compare, patch and HTML report.", "You want one-time pricing instead of another web account."]
  },
  {
    slug: "textdiff-vs-kaleidoscope", competitorName: "Kaleidoscope", targetToolSlug: "textdiff",
    title: "TextDiff or Kaleidoscope?",
    summary: "Kaleidoscope is a polished Mac diff and merge tool with deep Git and app integration. TextDiff focuses on a simple offline review, merge, patch and report workflow for text, JSON, CSV and folders.",
    chooseThem: ["You need advanced three-way merge, image diffs or deep integrations with Git clients and other Mac apps.", "Your team already pays for a subscription diff tool."],
    chooseUs: ["You want a one-time purchase for two-version text or folder comparisons.", "You need JSON/CSV semantic diff, per-change Keep original/Take changed merge, patch and standalone HTML report.", "You prefer a small app that does not ask for an account."]
  },
  {
    slug: "imageshrink-vs-tinypng", competitorName: "TinyPNG and Preview", targetToolSlug: "imageshrink",
    title: "ImageShrink or TinyPNG and Preview?",
    summary: "TinyPNG makes photos smaller for the web. Preview can resize one image. ImageShrink gets photos and videos under an exact form limit, in the size the form asks for.",
    chooseThem: ["You publish images on a website and only need lossy web compression.", "You resize a single image now and then with Preview."],
    chooseUs: ["A form or email gives an exact KB or MB limit and dimensions.", "You need passport/visa/photo presets, centre crop, video sizes, or images plus existing PDFs under one size limit.", "Your originals should stay untouched and files should never upload to a website."]
  },
  {
    slug: "captionwala-vs-capcut", competitorName: "CapCut and web caption tools", targetToolSlug: "captionwala",
    title: "CaptionWala or CapCut and web caption tools?",
    summary: "CapCut is a full video editor with cloud tools. CaptionWala focuses on offline captions, including Hinglish, and ready SRT files on your Mac.",
    chooseThem: ["You need a full video editor with timelines, effects and templates.", "You are happy to upload footage to a cloud service."],
    chooseUs: ["You want captions generated on your Mac without uploading footage.", "You need Hinglish speech handled and editable captions exported as SRT for your editor.", "You want to pay once and keep the files local."]
  },
  {
    slug: "developer-set-vs-devutils", competitorName: "DevUtils", targetToolSlug: "devset",
    title: "Developer set or DevUtils?",
    summary: "DevUtils bundles many small developer utilities in one Mac app. The Trexoo Developer set gives you six focused apps that keep their work files: JSONLens, TextDiff, HashCheck, Timestamp, SubnetMate and PortPilot.",
    chooseThem: ["You mostly need many tiny converters and formatters in one window.", "You do not need folder comparisons, release inspection or network planning."],
    chooseUs: ["You want deeper workflows: JSON schema/query/redaction, merge and folder diff, release signature inspection, manifest comparison, IPv6/VLSM with deploy exports, and port control.", "You want one set price for all six apps and offline local files.", "You may buy only the apps you need one by one."]
  }

];

export function getAlternativeBySlug(slug: string): AlternativeMeta | undefined {
  return ALTERNATIVES.find((a) => a.slug === slug);
}

export function getAlternativesForProduct(productSlug: string): AlternativeMeta[] {
  return ALTERNATIVES.filter((a) => a.targetToolSlug === productSlug);
}
