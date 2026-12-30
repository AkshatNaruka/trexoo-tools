import { NOTARISED, REFUND_FAQ, WARNING_FAQ } from "./products";

export interface FAQItem {
  question: string;
  answer: string;
}

/** Questions about buying. True for every app. */
export const GENERAL_FAQS: FAQItem[] = [
  { question: "Is there a subscription?", answer: "No. Each app has one price that you pay once. Updates are included." },
  { question: "Are there free versions or trials?", answer: "We do not run time-limited trials. Notchly, SpaceEX, ImageShrink, QRForge, JSONLens, and TextDiff have free versions you can keep forever, with a one-time Pro upgrade. The remaining apps and the Developer set are one-time purchases with no trial." },
  { question: "How do I get my key and download?", answer: "By email, a moment after you pay, and on the page shown right after paying. One-time purchase apps include a personal download link and one-line installer that stay active for 7 days; you can resend them anytime from Support." },
  { question: "How do I pay?", answer: "On a secure page run by Dodo Payments. It shows the ways to pay in your country and adds tax where the law requires it." },
  ...(NOTARISED ? [] : [WARNING_FAQ]),
  REFUND_FAQ
];
