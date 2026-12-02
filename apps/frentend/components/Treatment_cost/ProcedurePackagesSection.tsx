"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

interface ProcedurePackage {
  id: string;
  title: string;
  shortDesc: string;
  category: string;
  price: string;
  priceSuffix: string;
  popular?: boolean;
  features: string[];
  serviceHref: string;
}

const filterCategories = [
  { key: "all", label: "All Procedures" },
  { key: "hair-transplant", label: "Hair Transplant" },
  { key: "hairline-crown", label: "Hairline & Crown" },
  { key: "facial-hair", label: "Facial Hair" },
  { key: "corrective", label: "Corrective & Restoration" },
];

const procedurePackages: ProcedurePackage[] = [
  {
    id: "fue",
    title: "FUE Hair Transplant",
    shortDesc:
      "Individual follicular units extracted and implanted for natural density without a linear scar.",
    category: "hair-transplant",
    price: "₹90,000",
    priceSuffix: "/session (from ₹50/graft)",
    features: [
      "Natural-looking results",
      "Minimal downtime",
      "Ideal for most hair types",
    ],
    serviceHref: "/services/fue",
  },
  {
    id: "dhi-qht",
    title: "Realdense / DHI Transplant",
    shortDesc:
      "Direct implanter placement designed for higher density, exact angle control, and rapid recovery.",
    category: "hair-transplant",
    price: "₹1,20,000",
    priceSuffix: "/session (from ₹100/graft)",
    popular: true,
    features: [
      "Maximum placement density",
      "No pre-made channel incisions",
      "Faster scalp recovery",
    ],
    serviceHref: "/services/qht",
  },
  {
    id: "sapphire-fue",
    title: "Sapphire FUE",
    shortDesc:
      "Advanced FUE technique using precision sapphire blades for finer micro-channels.",
    category: "hair-transplant",
    price: "₹1,10,000",
    priceSuffix: "/session",
    features: [
      "More precise graft placement",
      "Reduced tissue trauma",
      "Quicker healing window",
    ],
    serviceHref: "/services/ultradense",
  },
  {
    id: "fut",
    title: "FUT Hair Transplant",
    shortDesc:
      "Proven strip method suited for patients requiring high graft counts in a single session.",
    category: "hair-transplant",
    price: "₹45,000 - ₹95,000",
    priceSuffix: "typical range (from ₹70/graft)",
    features: [
      "High single-session graft yield",
      "Microscopic unit dissection",
      "Cost-effective for larger areas",
    ],
    serviceHref: "/services/fut",
  },
  {
    id: "hairline",
    title: "Custom Hairline Restoration",
    shortDesc:
      "Designed to recreate a natural, dense, and age-appropriate hairline contour.",
    category: "hairline-crown",
    price: "₹80,000",
    priceSuffix: "/session",
    features: [
      "Natural hairline design",
      "Face-framing symmetry",
      "Single-hair soft front zone",
    ],
    serviceHref: "/services/customhair",
  },
  {
    id: "crown",
    title: "Crown Restoration",
    shortDesc:
      "Specialized swirl-pattern transplantation tailored for vertex and crown thinning.",
    category: "hairline-crown",
    price: "₹95,000",
    priceSuffix: "/session (₹80k - ₹3L range)",
    features: [
      "Natural crown swirl pattern",
      "High graft survival",
      "Balanced upper coverage",
    ],
    serviceHref: "/services/crown_hair",
  },
  {
    id: "beard",
    title: "Beard Transplant",
    shortDesc:
      "Facial hair follicle transplantation to sculpt a fuller, even, patch-free beard.",
    category: "facial-hair",
    price: "₹85,000",
    priceSuffix: "/session",
    features: [
      "Natural beard growth",
      "Custom facial contour",
      "Can be shaved and styled",
    ],
    serviceHref: "/services/customhair",
  },
  {
    id: "eyebrow",
    title: "Eyebrow Transplant",
    shortDesc:
      "Precision single-hair micro-grafting to restore full, naturally angled eyebrows.",
    category: "facial-hair",
    price: "₹65,000",
    priceSuffix: "/session",
    features: [
      "Ultra-fine single-hair precision",
      "Custom eyebrow arch",
      "Natural flat growth angle",
    ],
    serviceHref: "/services/customhair",
  },
  {
    id: "corrective",
    title: "Hair Transplant Repair",
    shortDesc:
      "Expert revision procedure to correct unnatural hairlines, low density, or visible scarring.",
    category: "corrective",
    price: "₹1,30,000",
    priceSuffix: "/session (₹60k minor - ₹3L major)",
    features: [
      "Fixes unnatural hairlines",
      "Donor & scar concealment",
      "Detailed revision planning",
    ],
    serviceHref: "/services/hairrepair",
  },
  {
    id: "hair-restoration",
    title: "Hair Restoration",
    shortDesc:
      "Comprehensive surgical and supportive therapy plan to arrest shedding and restore density.",
    category: "corrective",
    price: "₹75,000",
    priceSuffix: "/session",
    features: [
      "Supports dormant follicles",
      "Restores hair volume",
      "Guided follow-up care",
    ],
    serviceHref: "/services/noshave",
  },
];

export default function ProcedurePackagesSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const visiblePackages =
    activeCategory === "all"
      ? procedurePackages
      : procedurePackages.filter((item) => item.category === activeCategory);

  return (
    <section
      id="procedure-packages"
      className="relative w-full bg-[#fcfdff] py-14 sm:py-20 lg:py-24 overflow-hidden border-t border-[#e8f2fb]"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-8 sm:mb-12">
          <p className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.22em] text-[#0066b3] mb-2.5">
            PROCEDURE PACKAGES
          </p>
          <h2 className="text-[26px] sm:text-[36px] lg:text-[44px] font-extrabold leading-[1.15] tracking-tight text-[#001e56]">
            Treatment Pricing{" "}
            <span className="text-[#0066b3]">by Procedure</span>
          </h2>
          <p className="mt-3 text-[14.5px] sm:text-[16px] leading-relaxed text-[#475569]">
            Compare starting session prices across scalp, facial hair, and
            corrective procedures, or filter by treatment focus.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter treatment cost packages by category"
          className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto pb-3 mb-8 sm:mb-10 scrollbar-none"
        >
          {filterCategories.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.key)}
                className={`min-h-[44px] px-5 sm:px-6 py-2.5 rounded-full text-[13.5px] sm:text-[14px] font-semibold whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] focus-visible:ring-offset-2 ${
                  isActive
                    ? "bg-[#001e56] text-white shadow-sm border border-[#001e56]"
                    : "bg-white text-[#001e56] border border-[#cbd5e1] hover:bg-[#f1f8fe] hover:border-[#0066b3]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Responsive Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {visiblePackages.map((pkg) => (
            <article
              key={pkg.id}
              className={`rounded-[24px] bg-white p-6 sm:p-7 flex flex-col justify-between transition-shadow ${
                pkg.popular
                  ? "border-2 border-[#0066b3] shadow-[0_10px_30px_rgba(0,102,179,0.12)]"
                  : "border border-[#dcebf7] shadow-[0_4px_18px_rgba(0,30,86,0.04)] hover:shadow-[0_10px_28px_rgba(0,30,86,0.08)]"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="text-[19px] sm:text-[21px] font-bold text-[#001e56] leading-snug">
                    {pkg.title}
                  </h3>
                  {pkg.popular && (
                    <span className="shrink-0 px-3 py-1 rounded-full bg-[#001e56] text-[10.5px] font-bold uppercase tracking-wider text-white">
                      Most Requested
                    </span>
                  )}
                </div>

                <p className="text-[13.5px] sm:text-[14px] text-[#475569] leading-relaxed mb-5">
                  {pkg.shortDesc}
                </p>

                <ul className="flex flex-col gap-2.5 mb-7">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#dcf1fd] text-[#0066b3] flex items-center justify-center shrink-0">
                        <Check
                          className="w-3.5 h-3.5"
                          strokeWidth={2.8}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="text-[13.5px] font-semibold text-[#001e56]">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#e8f2fb] flex items-end justify-between gap-3">
                <div>
                  <span className="text-[11.5px] font-semibold text-[#475569] block">
                    Starting From
                  </span>
                  <div className="text-[23px] sm:text-[26px] font-extrabold text-[#001e56] leading-tight mt-0.5">
                    {pkg.price}
                  </div>
                  <span className="text-[12px] font-medium text-[#475569] block mt-0.5">
                    {pkg.priceSuffix}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={pkg.serviceHref}
                    className="inline-flex items-center justify-center min-h-[44px] px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-[13px] font-bold text-[#001e56] hover:border-[#0066b3] hover:text-[#0066b3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56]"
                  >
                    Details
                  </Link>
                  <a
                    href="#consultation-form"
                    aria-label={`Book consultation for ${pkg.title}`}
                    className="w-11 h-11 rounded-full bg-[#001e56] text-white flex items-center justify-center hover:bg-[#0066b3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] focus-visible:ring-offset-2"
                  >
                    <ArrowRight className="w-4.5 h-4.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Navy Quote Banner matching Home TransparentPricing */}
        <div className="mt-12 sm:mt-16 relative w-full rounded-[24px] sm:rounded-[28px] bg-[#001e56] p-6 sm:p-9 text-white shadow-xl overflow-hidden">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 lg:gap-8">
            <div className="lg:max-w-xs shrink-0 lg:pr-6 lg:border-r border-white/20 max-lg:border-b max-lg:border-white/15 max-lg:pb-5">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#38bdf8] mb-1.5 block">
                PERSONALISED FOR YOU
              </span>
              <h3 className="text-[22px] sm:text-[26px] font-extrabold leading-tight">
                Get an Accurate Price{" "}
                <span className="text-[#38bdf8]">for Your Hair Goals.</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 flex-1">
              <div>
                <h4 className="text-[15px] font-bold text-white mb-1">
                  Doctor Assessment
                </h4>
                <p className="text-[13px] text-white/80 leading-snug">
                  Discuss your scalp density and coverage goals directly with
                  specialists.
                </p>
              </div>
              <div>
                <h4 className="text-[15px] font-bold text-white mb-1">
                  Customised Plan
                </h4>
                <p className="text-[13px] text-white/80 leading-snug">
                  Receive a graft estimate and technique recommendation tailored
                  to your donor area.
                </p>
              </div>
              <div>
                <h4 className="text-[15px] font-bold text-white mb-1">
                  Clear Breakdown
                </h4>
                <p className="text-[13px] text-white/80 leading-snug">
                  Know your complete procedure cost upfront with zero hidden
                  charges.
                </p>
              </div>
            </div>

            <div className="shrink-0 flex items-center">
              <a
                href="#consultation-form"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3.5 rounded-full bg-white text-[#001e56] font-bold text-[14px] w-full sm:w-auto shadow-md hover:bg-[#e9f4fd] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#001e56]"
              >
                <span>Get a Personalised Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
