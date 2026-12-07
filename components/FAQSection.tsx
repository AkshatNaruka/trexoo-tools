"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { GENERAL_FAQS } from "@/lib/faqs";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section style={{ padding: "80px 0", position: "relative" }}>
      <div className="container" style={{ maxWidth: "800px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <div className="badge" style={{ marginBottom: "14px" }}>
            <HelpCircle size={12} />
            <span>KNOWLEDGE BASE</span>
          </div>
          <h2
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            Frequently Asked Questions
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.95rem",
              marginTop: "8px",
            }}
          >
            Clear answers regarding one-time licensing, Gatekeeper quarantine bypass, and zero-telemetry architecture.
          </p>
        </div>

        {/* Accordion List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {GENERAL_FAQS.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="x-card"
                style={{
                  padding: "0",
                  overflow: "hidden",
                }}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  style={{
                    width: "100%",
                    padding: "18px 20px",
                    background: "transparent",
                    border: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    cursor: "pointer",
                    textAlign: "left",
                    color: "#ffffff",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: 500,
                      paddingRight: "16px",
                      color: isOpen ? "#ffffff" : "var(--text-secondary)",
                    }}
                  >
                    {faq.question}
                  </span>

                  <div
                    style={{
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s ease",
                      color: "var(--text-muted)",
                      flexShrink: 0,
                    }}
                  >
                    <ChevronDown size={16} />
                  </div>
                </button>

                {isOpen && (
                  <div
                    style={{
                      padding: "0 20px 20px 20px",
                      color: "var(--text-muted)",
                      fontSize: "0.88rem",
                      lineHeight: 1.6,
                      borderTop: "1px solid var(--border)",
                      paddingTop: "14px",
                    }}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
