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
    chooseUs: ["You already have the JSON and want to read, fix or format it.", "You want no account and no sync.", "You want Swift or TypeScript types from a sample."]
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
    chooseUs: ["You want a clear “It matches”, without comparing the letters yourself.", "Your files are many gigabytes.", "You want to drop a file and be done."]
  },
  {
    slug: "epochconverter", competitorName: "EpochConverter", targetToolSlug: "timestamp",
    title: "Timestamp or EpochConverter?",
    summary: "EpochConverter is a free website that many developers know. Timestamp does the same job in a Mac app, with every format and your cities on one screen.",
    chooseThem: ["You convert a timestamp once in a while.", "You need code examples for many programming languages."],
    chooseUs: ["You read logs every day and want to paste any format into one box.", "You work with people in several time zones.", "You want it to work without internet."]
  },
  {
    slug: "ilovepdf", competitorName: "iLovePDF", targetToolSlug: "images2pdf",
    title: "Images2PDF or iLovePDF?",
    summary: "iLovePDF is a website that edits, joins and converts PDFs. Images2PDF only turns pictures into a PDF, and does it on your Mac.",
    chooseThem: ["You need to join, split or edit PDFs you already have.", "You are not at your own computer."],
    chooseUs: ["Your scans show passports, contracts or bills that you do not want to upload.", "You want to see and arrange the pages first.", "You want full quality or a small file, as you choose."]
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
    chooseThem: ["You need the answer once.", "You work with IPv6, which SubnetMate does not support."],
    chooseUs: ["You plan networks on AWS, Azure or Google Cloud and need the real count.", "You split a network and want to copy the whole list.", "You do not want to type a company’s network into a website."]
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
    chooseUs: ["You compare contracts, configs or code that should stay with you.", "You want to see the changed words, not only the lines.", "You need a patch file."]
  },
  {
    slug: "timeanddate-calculator", competitorName: "timeanddate.com", targetToolSlug: "datecalc",
    title: "DateCalc or timeanddate.com?",
    summary: "The website knows the public holidays of many countries. DateCalc remembers your own working week and your own days off.",
    chooseThem: ["You want public holidays filled in for you.", "You count days once in a while."],
    chooseUs: ["You plan with the same working week and days off every time.", "Your week is not Monday to Friday.", "You want it to work without internet."]
  },
  {
    slug: "online-margin-calculators", competitorName: "Online margin calculators", targetToolSlug: "margincalc",
    title: "MarginCalc or an online margin calculator?",
    summary: "Most websites work out margin from cost and price. MarginCalc also takes off payment fees and shows what a discount really costs you.",
    chooseThem: ["You need one number, once."],
    chooseUs: ["You sell online and pay card fees.", "You plan sales and want to know how many more you must sell.", "You want to know when your monthly costs are covered."]
  },
  {
    slug: "qr-tiger", competitorName: "QR Tiger", targetToolSlug: "qrforge",
    title: "QRForge or QR Tiger?",
    summary: "QR Tiger makes codes that you can change and count later, because they pass through its website. QRForge puts your link directly in the code.",
    chooseThem: ["You need to count scans.", "You need to change where a printed code leads.", "You want a logo inside the code."],
    chooseUs: ["You want codes that keep working whatever happens to the maker.", "You want to pay once, not every month.", "You want to know that the code can be read before you print it."]
  }
];

export function getAlternativeBySlug(slug: string): AlternativeMeta | undefined {
  return ALTERNATIVES.find((a) => a.slug === slug);
}

export function getAlternativesForProduct(productSlug: string): AlternativeMeta[] {
  return ALTERNATIVES.filter((a) => a.targetToolSlug === productSlug);
}
