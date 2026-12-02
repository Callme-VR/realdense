"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface GrowthMilestone {
  id: string;
  title: string;
  subtitle: string;
  whatHappens: string[];
  clinicSupport: string[];
}

const milestones: GrowthMilestone[] = [
  {
    id: "weeks-1-2",
    title: "Weeks 1 to 2",
    subtitle: "Initial Healing & Scab Clearing",
    whatHappens: [
      "Mild redness and pinpoint scabs settle as donor and recipient areas close.",
      "Transplanted grafts anchor securely beneath the skin surface.",
    ],
    clinicSupport: [
      "Prescription antibiotic and comfort medications for smooth healing.",
      "Guided first scalp wash and sleeping elevation instructions.",
    ],
  },
  {
    id: "weeks-3-6",
    title: "Weeks 3 to 6",
    subtitle: "Natural Shedding Reset",
    whatHappens: [
      "Transplanted hair shafts shed temporarily while healthy roots remain active.",
      "Scalp appearance returns to baseline before the next growth cycle begins.",
    ],
    clinicSupport: [
      "Doctor reassurance check-in so shedding milestones are understood clearly.",
      "Guidance on resuming light exercise and regular hair care routines.",
    ],
  },
  {
    id: "months-3-4",
    title: "Months 3 to 4",
    subtitle: "Early Sprouting Begins",
    whatHappens: [
      "Fine new hairs begin emerging along the designed hairline and crown.",
      "Initial texture gradually strengthens week by week.",
    ],
    clinicSupport: [
      "Scheduled 3-month progress review with your care team.",
      "Supportive scalp nutrition and topical plan tailored to your hair type.",
    ],
  },
  {
    id: "months-6-8",
    title: "Months 6 to 8",
    subtitle: "Noticeable Density & Framing",
    whatHappens: [
      "Hair shafts thicken and cover sparse frontal and mid-scalp zones.",
      "Most patients style their hair naturally with clear visual coverage.",
    ],
    clinicSupport: [
      "Mid-journey density assessment comparing pre-op and progress photos.",
      "Review of native hair maintenance alongside transplanted follicles.",
    ],
  },
  {
    id: "months-12-18",
    title: "Months 12 to 18",
    subtitle: "Final Maturation & Full Density",
    whatHappens: [
      "Hairline, temple angles, and crown swirl reach full thickness and caliber.",
      "Transplanted follicles continue growing permanently like natural hair.",
    ],
    clinicSupport: [
      "Final outcome evaluation and long-term scalp health guidance.",
      "Direct access to Realdense specialists for any future questions.",
    ],
  },
];

export default function GrowthTimelineSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = milestones[activeIndex];

  return (
    <section className="relative isolate w-full overflow-hidden bg-[#e8f4fb] py-14 sm:py-20 lg:py-24">
      <div className="absolute inset-0 -z-10 w-full h-full pointer-events-none select-none overflow-hidden">
        <Image
          src="/Fut_page_images/fut-patient-results-background.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-top"
          quality={90}
        />
      </div>

      <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-[780px] mx-auto mb-10 sm:mb-14">
          <span className="text-[11.5px] sm:text-[13px] font-bold uppercase tracking-[0.22em] text-[#0066b3] mb-2.5 block">
            HOW RESULTS DEVELOP
          </span>
          <h2 className="text-[26px] sm:text-[36px] lg:text-[44px] font-extrabold tracking-[-0.03em] leading-[1.16] text-[#001e56]">
            Month-by-Month Hair{" "}
            <span className="text-[#0066b3]">Growth Timeline</span>
          </h2>
          <p className="mt-3.5 text-[14.5px] sm:text-[16px] leading-[1.7] text-[#475569]">
            Hair restoration results unfold progressively over 12 to 18 months.
            Select each stage to see what happens to your grafts and how our
            team supports recovery.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[290px_380px_1fr] xl:grid-cols-[310px_400px_1fr] gap-8 items-center">
          {/* Left: Vertical Stepper Buttons */}
          <div className="relative">
            <div
              className="absolute left-[11px] top-[24px] bottom-[24px] w-[2px] bg-[#b5d9f0]"
              aria-hidden="true"
            />
            <div role="tablist" aria-label="Growth milestones" className="space-y-3">
              {milestones.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className="relative w-full flex items-center gap-3.5 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] rounded-[20px]"
                  >
                    <span className="relative z-10 shrink-0">
                      <span
                        className={`w-[24px] h-[24px] rounded-full border-2 flex items-center justify-center transition-colors ${
                          isActive
                            ? "border-[#0066b3] bg-white ring-4 ring-[#0066b3]/20"
                            : "border-[#93c5fd] bg-white group-hover:border-[#0066b3]"
                        }`}
                      >
                        <span
                          className={`w-[9px] h-[9px] rounded-full ${
                            isActive ? "bg-[#0066b3]" : "bg-[#0066b3]/50"
                          }`}
                        />
                      </span>
                    </span>

                    <span
                      className={`flex-1 rounded-[18px] px-4.5 py-3 min-h-[58px] flex flex-col justify-center transition-all ${
                        isActive
                          ? "bg-[#001e56] text-white shadow-[0_8px_22px_rgba(0,30,86,0.2)]"
                          : "bg-white text-[#001e56] border border-[#d5eaf7] hover:border-[#0066b3]"
                      }`}
                    >
                      <span className="text-[14.5px] sm:text-[15.5px] font-bold leading-tight">
                        {item.title}
                      </span>
                      <span
                        className={`text-[12px] mt-0.5 leading-snug ${
                          isActive ? "text-sky-100" : "text-[#475569]"
                        }`}
                      >
                        {item.subtitle}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center: Recovery Care Image */}
          <div className="w-full flex justify-center">
            <div className="relative w-full max-w-[390px] aspect-[4/4.4] rounded-[26px] sm:rounded-[32px] overflow-hidden shadow-[0_12px_36px_rgba(0,30,86,0.12)] border border-white bg-white">
              <Image
                src="/Fut_page_images/Recovery.webp"
                alt="Post-procedure hair transplant care and scalp recovery"
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right: Milestone Details */}
          <div
            role="tabpanel"
            className="flex flex-col gap-5 w-full"
          >
            <div className="rounded-[24px] bg-white p-6 sm:p-7 border border-[#d5eaf7] shadow-[0_6px_22px_rgba(3,30,80,0.05)]">
              <h3 className="text-[18px] sm:text-[20px] font-bold text-[#001e56] mb-4">
                What Happens to Your Hair
              </h3>
              <ul className="space-y-3">
                {current.whatHappens.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#001e56] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="text-[14px] text-[#475569] leading-relaxed">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[24px] bg-white p-6 sm:p-7 border border-[#d5eaf7] shadow-[0_6px_22px_rgba(3,30,80,0.05)]">
              <h3 className="text-[18px] sm:text-[20px] font-bold text-[#001e56] mb-4">
                How Realdense Supports You
              </h3>
              <ul className="space-y-3">
                {current.clinicSupport.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#0066b3] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="text-[14px] text-[#475569] leading-relaxed">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
