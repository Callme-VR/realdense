"use client";

import React, { useState } from "react";

interface CostFAQItem {
  id: number;
  question: string;
  answer: string;
}

const costFaqs: CostFAQItem[] = [
  {
    id: 1,
    question: "How is hair transplant cost calculated at Realdense?",
    answer:
      "Your cost is based on the number of follicular grafts needed for your baldness grade and the surgical method selected. Published per-graft rates start at ₹50 for FUE, ₹70 for FUT, and ₹100 for Realdense (QHT), while focused session packages start from ₹65,000 depending on the treatment area.",
  },
  {
    id: 2,
    question: "Why does Realdense (QHT) cost more per graft than standard FUE?",
    answer:
      "Realdense uses simultaneous extraction and implanter placement to reduce the time follicles spend outside the body. That workflow requires specialized implanter pens, higher magnification, and a larger surgical team, which is reflected in the ₹100 per-graft starting rate.",
  },
  {
    id: 3,
    question: "What is the typical cost for crown or repair procedures?",
    answer:
      "Crown restoration typically ranges from ₹80,000 to ₹1,50,000 for moderate thinning and ₹1,50,000 to ₹3,00,000 when higher graft counts are required. Minor hair transplant repairs generally range from ₹60,000 to ₹1,20,000, while major corrective work ranges from ₹1,50,000 to ₹3,00,000.",
  },
  {
    id: 4,
    question: "Are doctor consultations and follow-up visits included?",
    answer:
      "Yes. Your initial specialist assessment, hairline planning, post-procedure medication kit, first scalp wash guidance, and scheduled recovery follow-ups are covered as part of your treatment plan.",
  },
  {
    id: 5,
    question: "Will the final quote change after I arrive at the clinic?",
    answer:
      "No surprise charges are added on surgery day. Once a doctor assesses your donor density and confirms your target graft count, you receive a written cost breakdown before scheduling your procedure.",
  },
  {
    id: 6,
    question: "How many grafts will I actually need?",
    answer:
      "Receding hairlines (Grade 2) commonly require 1,000 to 1,500 grafts, moderate frontal and mid-scalp thinning (Grade 3 to 4) requires 1,800 to 2,600 grafts, and full upper-scalp restoration (Grade 6 to 7) can require 3,800 to 5,000 grafts across one or more sittings.",
  },
];

export default function CostFaqSection() {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleFAQ = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#edf7fe] py-16 sm:py-20 lg:py-24">
      {/* Subtle Ambient Dot Matrix Corner matching FAQSection */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
        aria-hidden="true"
      >
        <div className="absolute right-0 top-0 h-72 w-80 opacity-30 sm:w-96">
          <svg width="100%" height="100%" viewBox="0 0 380 280" fill="none">
            <defs>
              <pattern
                id="costFaqDotGrid"
                x="0"
                y="0"
                width="18"
                height="18"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="2" cy="2" r="1.3" fill="#0066b3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#costFaqDotGrid)" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Heading */}
          <div className="flex flex-col items-start lg:col-span-5 lg:pt-3">
            <span className="text-[12.5px] font-bold uppercase tracking-[0.24em] text-[#0066b3] sm:text-[13px]">
              PRICING FAQ
            </span>

            <h2 className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[46px]">
              <span className="block text-[#001e56]">Questions About</span>
              <span className="block text-[#0066b3]">Treatment Cost</span>
            </h2>

            <p className="mt-5 max-w-[400px] text-[14.5px] font-normal leading-[1.65] text-[#475569] sm:text-[15.5px]">
              Clear answers on how grafts are priced, what every session plan
              covers, and how to confirm your exact quote.
            </p>
          </div>

          {/* Right Column: Accordion */}
          <div className="flex flex-col gap-3.5 sm:gap-4 lg:col-span-7">
            {costFaqs.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `cost-faq-panel-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`border border-[#7cc5f8] transition-all duration-200 overflow-hidden rounded-[18px] sm:rounded-[20px] ${
                    isOpen
                      ? "bg-[#e3f2fd] p-5 sm:p-6"
                      : "bg-white px-5 py-3.5 sm:px-6 sm:py-4 hover:border-[#0066b3]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full min-h-[44px] cursor-pointer select-none items-center justify-between gap-3 text-left sm:gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] rounded-xl"
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[14px] font-bold text-[#001e56] transition-colors sm:h-10 sm:w-10 sm:text-[15px] ${
                        isOpen ? "bg-white shadow-xs" : "bg-[#eaf5fe]"
                      }`}
                    >
                      {item.id}
                    </div>

                    <span className="flex-1 text-[15px] font-bold leading-snug text-[#001e56] sm:text-[16.5px]">
                      {item.question}
                    </span>

                    <div className="shrink-0 text-[#001e56]">
                      <svg
                        className={`h-5 w-5 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.4}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="mt-3.5 pr-2 pl-[48px] text-[13.5px] leading-[1.65] text-[#334155] sm:pr-6 sm:pl-[52px] sm:text-[14.5px]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
