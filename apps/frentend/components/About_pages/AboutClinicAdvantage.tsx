import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Stethoscope, Microscope, HeartHandshake, ClipboardList, ArrowRight } from "lucide-react";

const careTeamRoles = [
  {
    role: "Hair Restoration Surgeons",
    responsibility:
      "Lead hairline design, extraction planning, and precision graft implantation.",
    icon: Stethoscope,
  },
  {
    role: "Dermatologists",
    responsibility:
      "Evaluate scalp health, shedding patterns, and supportive medical therapy.",
    icon: Microscope,
  },
  {
    role: "Anesthetists & Surgical Nurses",
    responsibility:
      "Maintain painless local anesthesia, vital comfort, and strict operating room sterility.",
    icon: HeartHandshake,
  },
  {
    role: "Patient Care Coordinators",
    responsibility:
      "Provide clear written pricing, pre-op guidance, and 12 to 18 month follow-up check-ins.",
    icon: ClipboardList,
  },
];

export default function AboutClinicAdvantage() {
  return (
    <section className="w-full bg-white py-14 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Care Team Structure Card */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.22em] text-[#0066b3] mb-2.5 block">
                MULTIDISCIPLINARY CARE TEAM
              </span>
              <h2 className="text-[26px] sm:text-[36px] lg:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.16] text-[#001e56]">
                A Coordinated Medical Team{" "}
                <span className="text-[#0066b3]">For Every Procedure</span>
              </h2>
              <p className="mt-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#475569]">
                Hair restoration is a team discipline. Rather than handing off
                your procedure to unverified technicians, Realdense structures
                every session around four dedicated clinical roles.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {careTeamRoles.map((member) => {
                const Icon = member.icon;
                return (
                  <div
                    key={member.role}
                    className="rounded-[20px] bg-[#f6fbff] border border-[#dcebf7] p-5 flex flex-col gap-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#001e56] text-white flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-bold text-[#001e56] leading-snug">
                        {member.role}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#475569]">
                        {member.responsibility}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Accredited Clinic Environment & Travel Care Card */}
          <div className="lg:col-span-5 rounded-[24px] sm:rounded-[28px] bg-[#001e56] text-white overflow-hidden shadow-xl flex flex-col justify-between">
            <div className="relative h-52 sm:h-60 w-full">
              <Image
                src="/images/clinic/footer.webp"
                alt="Realdense Hair Restoration Centre facility"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#001e56] via-[#001e56]/40 to-transparent"
                aria-hidden="true"
              />
            </div>

            <div className="p-6 sm:p-8 pt-2 flex flex-col justify-between flex-1">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7dd3fc] block mb-2">
                  MODERN CLINIC INFRASTRUCTURE
                </span>
                <h3 className="text-[21px] sm:text-[24px] font-extrabold leading-snug mb-3">
                  Designed for Local and Traveling Patients
                </h3>
                <p className="text-[13.5px] sm:text-[14.5px] leading-[1.65] text-white/85 mb-6">
                  Patients travel to our Bandra West, Mumbai centre from across
                  India and abroad for modern FUE, FUT, and Realdense (QHT)
                  care supported by clear communication and transparent pricing.
                </p>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="rounded-xl bg-white/10 border border-white/15 p-3.5 flex items-center gap-3">
                    <div className="relative w-10 h-10 shrink-0">
                      <Image
                        src="/images/why-india/verified-shield.webp"
                        alt="Clinical safety standards"
                        fill
                        sizes="40px"
                        className="object-contain"
                      />
                    </div>
                    <span className="text-[12.5px] font-semibold text-white leading-snug">
                      Surgeon-Led Protocols
                    </span>
                  </div>
                  <div className="rounded-xl bg-white/10 border border-white/15 p-3.5 flex items-center gap-3">
                    <div className="relative w-10 h-10 shrink-0">
                      <Image
                        src="/images/why-india/accredited-hospital.webp"
                        alt="Modern hair restoration facility"
                        fill
                        sizes="40px"
                        className="object-contain"
                      />
                    </div>
                    <span className="text-[12.5px] font-semibold text-white leading-snug">
                      Sterile Surgical Suites
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/treatment-cost"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-xl bg-white text-[#001e56] font-bold text-[13.5px] hover:bg-[#e9f4fd] transition-colors flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#001e56]"
                >
                  <span>Explore Costs</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/faq"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 rounded-xl bg-white/10 text-white border border-white/25 font-semibold text-[13.5px] hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Read FAQs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
