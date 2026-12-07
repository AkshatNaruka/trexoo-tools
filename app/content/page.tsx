import { Metadata } from "next";
import Link from "next/link";
import { getProductBySlug } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { Sparkles, FileText, Image as ImageIcon, QrCode, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Content & Media Automation Utilities | Trexoo",
  description:
    "Offline tools for content creators and publishers. Vector QR generation, lossless image compression, and multi-page PDF compilation.",
  alternates: {
    canonical: "https://mac.everytools.top/content",
  },
  openGraph: {
    title: "Content & Media Automation Utilities | Trexoo",
    description: "Offline native tools for content creators and publishers.",
    url: "https://mac.everytools.top/content",
    siteName: "Trexoo",
    type: "website",
  },
};

export default function ContentMediaPage() {
  const imageShrink = getProductBySlug("imageshrink");
  const images2Pdf = getProductBySlug("images2pdf");
  const qrForge = getProductBySlug("qrforge");

  const creativeTools = [imageShrink, images2Pdf, qrForge].filter(Boolean);

  return (
    <div style={{ position: "relative" }}>
      {/* 1. HERO SECTION */}
      <section
        style={{
          paddingTop: "90px",
          paddingBottom: "60px",
          textAlign: "center",
          position: "relative",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Badge */}
          <div className="badge" style={{ marginBottom: "24px" }}>
            <Sparkles size={12} />
            <span>CREATIVE PIPELINES // CONTENT &amp; MEDIA</span>
          </div>

          <h1
            className="hero-title"
            style={{
              marginBottom: "20px",
              maxWidth: "920px",
            }}
          >
            PRECISION TOOLS FOR CONTENT &amp; MEDIA.
          </h1>

          <p
            className="hero-subtitle"
            style={{
              marginBottom: "48px",
              maxWidth: "640px",
            }}
          >
            Lossless image compression, vector QR code synthesis, and multi-page
            PDF compilation. Process high-res assets in bulk with Apple Metal and CoreImage acceleration.
          </p>
        </div>
      </section>

      {/* 2. CREATIVE TOOLS GRID */}
      <section style={{ paddingBottom: "80px" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "20px",
            }}
          >
            {creativeTools.map((product) => product && (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>


    </div>
  );
}
