"use client";

import React from "react";
import Image from "next/image";

interface CostFactor {
  step: string;
  title: string;
  description: string;
}

const costFactors: CostFactor[] = [
  {
    step: "01",
    title: "Number of Grafts & Baldness Grade",
    description:
      "The size of the thinning or bald area determines how many follicular units are required, which is the primary driver of total session cost.",
  },
  {
    step: "02",
    title: "Technique Chosen",
    description:
      "Standard FUE, FUT strip dissection, and Realdense (QHT) each use different surgical instruments, magnification workflows, and team sizes tailored to your density goals.",
  },
  {
    step: "03",
    title: "Surgeon Experience & Involvement",
    description:
      "Procedures led by experienced hair restoration surgeons ensure safer extraction, natural hairline angles, and consistent graft survival.",
  },
  {
    step: "04",
    title: "Number of Sessions Required",
    description:
      "Advanced Norwood stages (Grade 5 to 7) or combined crown-and-hairline plans may require staged sittings, affecting total investment.",
  },
  {
    step: "05",
    title: "Donor Area Density & Hair Type",
    description:
      "Coarse, curly, or repair-scarred donor zones require tailored extraction punches and slower placement to protect graft viability.",
  },
  {
    step: "06",
    title: "Clinical Infrastructure & Aftercare",
    description:
      "Accredited sterile operating rooms, single-use micro-instruments, prescription recovery kits, and scheduled follow-ups are factored into care quality.",
  },
];

export default function CostFactorsSection() {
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
        <div className="max-w-3xl mb-10 sm:mb-14">
          <p className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.22em] text-[#0066b3] mb-2.5">
            WHAT SHAPES YOUR QUOTE
          </p>
          <h2 className="text-[26px] sm:text-[36px] lg:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.18] text-[#001e56]">
            6 Factors That Determine Your{" "}
            <span className="text-[#0066b3]">Treatment Cost</span>
          </h2>
          <p className="mt-3.5 text-[14.5px] sm:text-[16px] leading-[1.7] text-[#475569]">
            Two patients with the same hair loss pattern can still receive
            slightly different quotes depending on donor strength, technique,
            and density targets.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {costFactors.map((item) => (
            <div
              key={item.step}
              className="rounded-[22px] sm:rounded-[24px] bg-white border border-[#d5eaf7] shadow-[0_6px_22px_rgba(3,30,80,0.06)] p-6 sm:p-7 flex flex-col transition-all duration-200 hover:shadow-[0_12px_30px_rgba(3,30,80,0.1)] hover:-translate-y-0.5"
            >
              <div
                style={{
                  background:
                    "linear-gradient(180deg, #B5DAEF 0%, #FFFFFF 100%)",
                  boxShadow:
                    "inset 0px -3px 4px rgba(5, 78, 116, 0.44), inset 0px 2.62px 7.86px #8DD8FF",
                }}
                className="w-13 h-13 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-[#001e56] font-extrabold text-[18px] mb-4 sm:mb-5 select-none shrink-0"
              >
                {item.step}
              </div>

              <h3 className="text-[17px] sm:text-[18px] font-bold text-[#001e56] mb-2 tracking-[-0.01em]">
                {item.title}
              </h3>

              <p className="text-[13.5px] sm:text-[14px] leading-[1.65] text-[#475569]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
