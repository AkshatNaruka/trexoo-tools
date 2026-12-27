import { NOTARISED, WARNING_FAQ } from "./products";

export interface FAQItem {
  question: string;
  answer: string;
}

/** Questions about buying. True for every app. */
export const GENERAL_FAQS: FAQItem[] = [
  { question: "Is there a subscription?", answer: "No. Each app has one price that you pay once. Updates are included." },
  { question: "Can I try an app first?", answer: "Yes. Most apps work fully for 7 days without an account or a card. SpaceEX shows you everything for free and asks for a key when you want it to clean. Every purchase can be refunded within 30 days." },
  { question: "How do I get my key?", answer: "By email, a moment after you pay. It is also shown on the page you see after paying. Notchly keys are sent by Dodo Payments in an email of their own." },
  { question: "How do I pay?", answer: "On a secure page run by Dodo Payments. It shows the ways to pay in your country and adds tax where the law requires it." },
  ...(NOTARISED ? [] : [WARNING_FAQ]),
  { question: "What if I do not like it?", answer: "Write to us within 30 days of buying and you get all your money back." }
];
