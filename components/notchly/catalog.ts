import { formatUSD, getProductBySlug } from "@/lib/products";

const notchly = getProductBySlug("notchly");
const portpilot = getProductBySlug("portpilot");

export const NOTCHLY_PRICE = notchly?.paused ? "Free" : formatUSD(notchly!.priceUSD);
export const NOTCHLY_CHECKOUT_HREF = "/checkout?product=notchly";
export const PORTPILOT_PRICE = portpilot ? formatUSD(portpilot.priceUSD) : "$9.99";
export const NOTCHLY_DOWNLOAD_HREF = notchly!.downloadUrl;