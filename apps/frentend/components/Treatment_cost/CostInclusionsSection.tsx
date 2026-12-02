import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, PlusCircle, ArrowRight } from "lucide-react";

const includedItems = [
  "Specialist doctor scalp evaluation and graft count mapping",
  "Custom hairline design matched to facial proportions",
  "Local anesthesia and sterile surgical room setup",
  "Single-use micro-punches and precision implanter tools",
  "Post-operative medication kit and first scalp wash guidance",
  "Scheduled follow-up check-ins during recovery and growth",
];

const optionalItems = [
  "Supportive PRP or growth-factor sessions if advised for native hair",
  "Unshaven (No-Shave) protocol requiring extended placement time",
  "Corrective scar revision or repair of previous external surgeries",
  "Multi-day staged sessions for Grade 6 to 7 full-scalp restoration",
];

export default function CostInclusionsSection() {
  return (
    <section className="w-full bg-white py-14 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Inclusions & Optional Additions */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <p className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.22em] text-[#0066b3] mb-2.5">
                NO HIDDEN SURPRISES
              </p>
              <h2 className="text-[26px] sm:text-[34px] lg:text-[40px] font-extrabold tracking-[-0.03em] leading-[1.18] text-[#001e56]">
                What Your Treatment Plan{" "}
                <span className="text-[#0066b3]">Covers</span>
              </h2>
              <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#475569]">
                Every quote is broken down in writing before surgery day so you
                know what is included in your base package and which clinical
                options are purely case-specific.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Included Card */}
              <div className="rounded-[22px] bg-[#f4fafe] border border-[#d5eaf7] p-5 sm:p-6">
                <h3 className="text-[16.5px] font-bold text-[#001e56] mb-4">
                  Included in Every Plan
                </h3>
                <ul className="space-y-3">
                  {includedItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[#334155]"
                    >
                      <CheckCircle2
                        className="w-4.5 h-4.5 text-[#0066b3] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Optional / Case-Specific Card */}
              <div className="rounded-[22px] bg-white border border-[#dce6f2] p-5 sm:p-6">
                <h3 className="text-[16.5px] font-bold text-[#001e56] mb-4">
                  Optional or Case-Specific
                </h3>
                <ul className="space-y-3">
                  {optionalItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[#475569]"
                    >
                      <PlusCircle
                        className="w-4.5 h-4.5 text-[#001e56] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: India Value Highlight Card */}
          <div className="lg:col-span-5 rounded-[24px] sm:rounded-[28px] bg-[#edf7fe] border border-[#cdebfd] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 mx-auto mb-5">
                <Image
                  src="/images/why-india/affordable-costs.webp"
                  alt="Cost-effective hair restoration care in India"
                  fill
                  sizes="144px"
                  className="object-contain"
                />
              </div>

              <span className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#0066b3] block text-center mb-2">
                WHY PATIENTS CHOOSE INDIA
              </span>
              <h3 className="text-[20px] sm:text-[23px] font-extrabold text-[#001e56] text-center leading-snug mb-3">
                Clinical Precision at Transparent Local Pricing
              </h3>
              <p className="text-[13.5px] sm:text-[14.5px] leading-[1.65] text-[#475569] text-center">
                Lower clinical overhead in India allows Realdense to deliver
                microscopic FUE, FUT, and Realdense (QHT) procedures led by
                experienced surgeons at a fraction of Western clinic fees,
                without compromising sterilization or graft handling standards.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#cceafe] flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href="#consultation-form"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-xl bg-[#001e56] text-white font-bold text-[14px] hover:bg-[#0c246c] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] focus-visible:ring-offset-2"
              >
                <span>Request Written Cost Breakdown</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                href="/services"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 rounded-xl bg-white text-[#001e56] border border-[#b6daf4] font-semibold text-[13.5px] hover:border-[#0066b3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56]"
              >
                Explore All Treatments
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
