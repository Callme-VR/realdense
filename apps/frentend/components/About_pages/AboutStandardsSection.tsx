"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface ClinicalStandard {
  id: string;
  step: string;
  title: string;
  shortDesc: string;
  headline: string;
  detail: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

const standardsData: ClinicalStandard[] = [
  {
    id: "diagnostics",
    step: "01",
    title: "Donor & Scalp Diagnostics",
    shortDesc: "Measurement before graft planning",
    headline: "Every surgery begins with donor preservation.",
    detail:
      "Before recommending FUE, FUT, or Realdense (QHT), our specialists assess donor density, follicle caliber, scalp laxity, and long-term miniaturization risk so your donor area stays healthy.",
    image: "/images/process/clinical-step-02.webp",
    imageAlt: "Detailed hair and scalp diagnostic evaluation",
    highlights: [
      "Detailed donor-zone density assessment",
      "Realistic graft count allocation per scalp zone",
      "Technique matched to hair curl, caliber, and stage",
    ],
  },
  {
    id: "sterility",
    step: "02",
    title: "Sterile Surgical Protocols",
    shortDesc: "Single-use punches and controlled handling",
    headline: "Strict surgical hygiene at every step.",
    detail:
      "Graft survival depends on temperature control, gentle handling, and sterile instrumentation. Our surgical rooms follow structured aseptic checklists with single-use micro-punches and implanters.",
    image: "/Fut_page_images/fut-grafts-dissection.webp",
    imageAlt: "Microscopic graft preparation in a sterile clinic setting",
    highlights: [
      "Single-use extraction punches and sterile blades",
      "Dedicated anesthetist monitoring patient comfort",
      "Minimal out-of-body time for harvested grafts",
    ],
  },
  {
    id: "artistry",
    step: "03",
    title: "Natural Hairline Artistry",
    shortDesc: "Facial symmetry and growth-angle matching",
    headline: "Hairlines designed to age naturally.",
    detail:
      "A dense transplant still looks artificial if angles or single-hair transitions are ignored. We place single-hair grafts along the leading edge and match existing swirl and temple direction.",
    image: "/images/process/clinical-step_01.webp",
    imageAlt: "Custom hairline planning and facial mapping",
    highlights: [
      "Age-appropriate hairline design and temple balance",
      "Single-hair grafts along the soft frontal edge",
      "Acute-angle placement for scalp, crown, and beard",
    ],
  },
  {
    id: "aftercare",
    step: "04",
    title: "Structured 12-18 Month Aftercare",
    shortDesc: "Guided healing from week one to full growth",
    headline: "Continuous doctor support beyond surgery day.",
    detail:
      "Recovery does not end when you leave the clinic. You receive a complete medication kit, first-wash instructions, and scheduled progress check-ins through every shedding and regrowth phase.",
    image: "/images/process/clinical-step-04.webp",
    imageAlt: "Post-operative recovery checkup and scalp care",
    highlights: [
      "Scheduled post-op wash and healing reviews",
      "Clear dos and don'ts for sleep, exercise, and sun",
      "Progress tracking through months 3, 6, 12, and 18",
    ],
  },
];

export default function AboutStandardsSection() {
  const [activeId, setActiveId] = useState<string>("diagnostics");
  const current =
    standardsData.find((item) => item.id === activeId) ?? standardsData[0];

  return (
    <section
      id="clinical-standards"
      className="relative isolate w-full overflow-hidden bg-[#e8f4fb] py-14 sm:py-20 lg:py-24"
    >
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
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <p className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.22em] text-[#0066b3] mb-2.5">
            CLINICAL STANDARDS
          </p>
          <h2 className="text-[26px] sm:text-[36px] lg:text-[44px] font-extrabold tracking-[-0.03em] leading-[1.16] text-[#001e56]">
            How We Protect{" "}
            <span className="text-[#0066b3]">Safety and Results</span>
          </h2>
          <p className="mt-3.5 text-[14.5px] sm:text-[16px] leading-[1.7] text-[#475569]">
            Select each stage below to see the medical protocols our surgical
            and dermatology teams follow for every procedure.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Interactive Pillar Tabs */}
          <div
            role="tablist"
            aria-label="Clinical standards"
            className="lg:col-span-5 flex flex-col gap-3"
          >
            {standardsData.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`standard-panel-${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`w-full text-left rounded-[20px] p-4 sm:p-5 min-h-[76px] border transition-all cursor-pointer flex items-center gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] focus-visible:ring-offset-2 ${
                    isSelected
                      ? "bg-[#001e56] text-white border-[#001e56] shadow-[0_12px_28px_rgba(0,30,86,0.18)]"
                      : "bg-white text-[#001e56] border-[#d5eaf7] hover:border-[#0066b3]"
                  }`}
                >
                  <span
                    className={`w-11 h-11 rounded-full flex items-center justify-center font-extrabold text-[15px] shrink-0 ${
                      isSelected
                        ? "bg-white/15 text-[#7dd3fc]"
                        : "bg-[#e9f4fd] text-[#0066b3]"
                    }`}
                  >
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[15.5px] sm:text-[16.5px] font-bold leading-snug">
                      {item.title}
                    </div>
                    <div
                      className={`text-[12.5px] mt-0.5 ${
                        isSelected ? "text-white/80" : "text-[#475569]"
                      }`}
                    >
                      {item.shortDesc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Standard Detail Panel */}
          <div
            id={`standard-panel-${current.id}`}
            role="tabpanel"
            className="lg:col-span-7 rounded-[24px] sm:rounded-[28px] bg-white border border-[#d5eaf7] shadow-[0_10px_32px_rgba(3,30,80,0.08)] p-5 sm:p-7 lg:p-8 flex flex-col justify-between gap-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7">
                <span className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#0066b3] block mb-2">
                  PROTOCOL {current.step}
                </span>
                <h3 className="text-[20px] sm:text-[24px] font-extrabold text-[#001e56] leading-snug mb-3">
                  {current.headline}
                </h3>
                <p className="text-[14px] sm:text-[15px] leading-[1.7] text-[#475569]">
                  {current.detail}
                </p>
              </div>

              <div className="md:col-span-5">
                <div className="relative aspect-[4/3.4] w-full rounded-[18px] overflow-hidden border border-[#e0eff8] bg-slate-50">
                  <Image
                    src={current.image}
                    alt={current.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 280px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#e8f2fb]">
              <h4 className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#001e56] mb-3">
                What This Means For You
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {current.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 rounded-xl bg-[#f4fafe] border border-[#e0eff8] p-3 text-[13px] font-semibold text-[#001e56] leading-snug"
                  >
                    <Check
                      className="w-4 h-4 text-[#0066b3] shrink-0 mt-0.5"
                      strokeWidth={2.8}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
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
