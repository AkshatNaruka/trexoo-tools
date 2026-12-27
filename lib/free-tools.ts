import type { ToolCopy } from "./tool-copy";

/**
 * Small tools that work in the browser, for people who need the answer once.
 * Each one says honestly when the Mac app is worth paying for.
 */
export interface FreeTool {
  slug: string;
  /** The name in lists. */
  name: string;
  /** Page heading, close to what people type into a search box. */
  heading: string;
  lead: string;
  demo: NonNullable<ToolCopy["demo"]>;
  /** The first limit in KB, for the photo tool. */
  start?: number;
  app: string;
  /** Why somebody would want the app after using this page. */
  why: string;
  notes: { question: string; answer: string }[];
}

export const FREE_TOOLS: FreeTool[] = [
  {
    slug: "compress-photo-to-50kb", name: "Photo under 50 KB", heading: "Make a photo smaller than 50 KB", lead: "Many forms only take a photo up to 20, 50 or 100 KB. Choose your photo, set the limit and save it. It never leaves your browser.",
    demo: "shrink", start: 50, app: "imageshrink", why: "ImageShrink does this for a whole folder at once, also for videos and PDFs, and it can watch your screenshot folder.",
    notes: [
      { question: "Will the photo still look good?", answer: "At 50 KB a photo of a face for a form looks fine. A large landscape loses detail. The page lowers the quality first and makes the picture smaller only when that is not enough." },
      { question: "The form also asks for a size in pixels. What now?", answer: "Some forms ask for something like 200 by 230 pixels. This page keeps the shape of your photo and does not cut it. Crop it first, for example in Preview on a Mac or in Photos on an iPhone." },
      { question: "Does it work with a photo from an iPhone?", answer: "In Safari, yes. Other browsers often cannot open HEIC photos. Export the photo as JPEG first." }
    ]
  },
  {
    slug: "qr-code-generator", name: "QR code", heading: "Make a QR code that never expires", lead: "Your link goes straight into the picture. There is no account, no short link in between and nothing that can be switched off later.",
    demo: "qr", app: "qrforge", why: "QRForge reads every code back before you print it, makes codes for Wi-Fi and contact cards, and saves PDF for the printer.",
    notes: [
      { question: "Why do some QR codes stop working?", answer: "Many websites put their own address in the code and send people on from there. When you stop paying or the website closes, the code leads nowhere. A code with your own link in it has nothing that can stop, as long as your page exists." },
      { question: "Can I change the link later?", answer: "No. The link is the picture. If you need to change it, print a link on your own website that you can point somewhere else." },
      { question: "PNG or SVG?", answer: "SVG for anything printed, because it stays sharp at any size. PNG for documents and chats." }
    ]
  },
  {
    slug: "working-days-calculator", name: "Working days", heading: "Count the working days between two dates", lead: "Choose two dates and the days you work. The answer changes as you do.",
    demo: "dates", app: "datecalc", why: "DateCalc remembers your working week and your days off, and also counts forward from a date.",
    notes: [
      { question: "Does it know public holidays?", answer: "No. They differ by country and even by state. Take them off the answer yourself, or keep your own list in DateCalc." },
      { question: "Is the last day counted?", answer: "You choose. For a notice period people usually count it. For a delivery time they usually do not." }
    ]
  },
  {
    slug: "profit-margin-calculator", name: "Profit margin", heading: "Work out your profit margin after fees", lead: "Enter what something costs you and what you charge. See what is left after payment fees, and what a discount really does to it.",
    demo: "margin", app: "margincalc", why: "MarginCalc keeps your costs and fees, and shows when your monthly costs are covered.",
    notes: [
      { question: "What is the difference between margin and markup?", answer: "Margin is the profit as a part of the price. Markup is the profit as a part of the cost. Something you buy for 50 and sell for 100 has a margin of 50% and a markup of 100%." },
      { question: "Why does a small discount hurt so much?", answer: "The discount comes out of your profit, not out of your cost. With a margin of 30%, a discount of 10% takes a third of what you earn." }
    ]
  },
  {
    slug: "unix-timestamp-converter", name: "Timestamp", heading: "Turn a Unix timestamp into a date", lead: "Paste a number from a log or a date from an email. It works out whether the number is in seconds, milliseconds or smaller.",
    demo: "time", app: "timestamp", why: "Timestamp also shows your cities side by side, with their nights and working hours, and works without internet.",
    notes: [
      { question: "What is a Unix timestamp?", answer: "The number of seconds since 1 January 1970 in UTC. It is the same number everywhere in the world, which is why computers like it." },
      { question: "How do I know whether it is seconds or milliseconds?", answer: "Count the digits. For dates in these years, 10 digits are seconds and 13 are milliseconds." }
    ]
  },
  {
    slug: "json-formatter", name: "JSON formatter", heading: "Format and check JSON", lead: "Paste JSON to read it. If something is wrong, you see the line and what is missing. Nothing is uploaded.",
    demo: "json", app: "jsonlens", why: "JSONLens opens large files, shows an outline you can search, and makes Swift or TypeScript types.",
    notes: [
      { question: "Why is my JSON not valid?", answer: "Most often there is a comma after the last item, a single quote where a double quote belongs, or a missing bracket. The message above names the place." },
      { question: "Are comments allowed?", answer: "Not in standard JSON. Some programs accept them in their settings files, but others will refuse the file." }
    ]
  }
];

export const getFreeTool = (slug: string) => FREE_TOOLS.find((t) => t.slug === slug);
