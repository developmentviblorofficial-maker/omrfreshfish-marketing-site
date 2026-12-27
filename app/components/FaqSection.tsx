"use client";

import React, { useState } from "react";
import { MinimalShell } from "./Decorations";
import SpecularButton from "./SpecularButton";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How can I order fresh seafood?",
    answer:
      "Download the OMR Fresh Fish mobile app, browse our daily fresh seafood categories, pick your preferred weight and cut, and place your order in a few taps.",
  },
  {
    question: "Which locations do you deliver to?",
    answer:
      "We currently deliver fresh fish and seafood across Chennai's OMR region. Enter your delivery pin code in the app to check exact slot availability.",
  },
  {
    question: "How is seafood handled and packaged?",
    answer:
      "Every catch is carefully selected, cleaned under hygienic conditions, and packed cleanly to help preserve freshness until it reaches your doorstep.",
  },
  {
    question: "How can I download the OMR Fresh Fish app?",
    answer:
      "Use the Google Play or App Store links on this page to download the OMR Fresh Fish mobile app directly to your smartphone.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "You can reach our customer support team via phone, WhatsApp, or email listed in the footer section below.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="relative isolate overflow-hidden bg-[#f8faf8] py-16 sm:py-22">
      <MinimalShell className="pointer-events-none absolute right-3 top-3 -z-10 h-12 w-16 rotate-6 opacity-[0.15] sm:h-16 sm:w-24 lg:right-8 lg:top-6 lg:h-20 lg:w-24" color="#087443" />
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <h2 className="text-[32px] font-extrabold tracking-[-0.025em] text-[#141918] sm:text-[38px]">
          Got Questions? We&apos;ve Got Answers.
        </h2>

        <div className="mt-7 space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-[#e6ede8] bg-white shadow-[0_3px_14px_rgba(6,78,50,0.03)] transition-shadow hover:shadow-[0_6px_20px_rgba(6,78,50,0.06)]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left"
                >
                  <span className="flex items-center gap-3 text-[15px] font-semibold text-[#141918]">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#141918]" />
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#087443] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#eef3ef] px-5 pb-4.5 pt-3 text-[14px] leading-[1.65] text-[#55615c]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-7">
          <SpecularButton
            href="#support"
            size="sm"
            radius={999}
            tint="#ffffff"
            tintOpacity={0.5}
            textColor="#087443"
            lineColor="#087443"
            baseColor="#087443"
            className="h-11 px-7 text-[14px] font-semibold"
          >
            View All FAQs
          </SpecularButton>
        </div>
      </div>
    </section>
  );
}

