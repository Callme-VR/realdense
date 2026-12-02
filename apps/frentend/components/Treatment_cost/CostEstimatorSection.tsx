"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calculator, ArrowRight, Info } from "lucide-react";

interface GraftStageOption {
  id: string;
  label: string;
  sublabel: string;
  minGrafts: number;
  maxGrafts: number;
  description: string;
}

interface TechniqueRateOption {
  id: string;
  label: string;
  ratePerGraft: number;
  summary: string;
  href: string;
  highlighted?: boolean;
}

const graftStages: GraftStageOption[] = [
  {
    id: "grade-2",
    label: "Hairline & Temples",
    sublabel: "Grade 2",
    minGrafts: 1000,
    maxGrafts: 1500,
    description: "Receding front hairline or temple corner refinement.",
  },
  {
    id: "grade-3-4",
    label: "Frontal & Mid-Scalp",
    sublabel: "Grade 3 to 4",
    minGrafts: 1800,
    maxGrafts: 2600,
    description: "Visible frontal recession paired with early crown thinning.",
  },
  {
    id: "grade-5",
    label: "Crown & Extended Top",
    sublabel: "Grade 5",
    minGrafts: 2800,
    maxGrafts: 3600,
    description: "Broader thinning across the hairline, mid-scalp, and vertex.",
  },
  {
    id: "grade-6-7",
    label: "Full Coverage Plan",
    sublabel: "Grade 6 to 7",
    minGrafts: 3800,
    maxGrafts: 5000,
    description: "High-graft restoration across all upper scalp zones.",
  },
  {
    id: "facial",
    label: "Beard or Eyebrow",
    sublabel: "Facial Zone",
    minGrafts: 500,
    maxGrafts: 1500,
    description: "Patch fill, beard shaping, or single-hair eyebrow sculpting.",
  },
];

const techniqueRates: TechniqueRateOption[] = [
  {
    id: "fue",
    label: "FUE Hair Transplant",
    ratePerGraft: 50,
    summary: "Individual follicle extraction with minimal downtime",
    href: "/services/fue",
  },
  {
    id: "fut",
    label: "FUT Strip Method",
    ratePerGraft: 70,
    summary: "High-yield donor strip dissection for larger sessions",
    href: "/services/fut",
  },
  {
    id: "realdense",
    label: "Realdense (QHT)",
    ratePerGraft: 100,
    summary: "Simultaneous extraction and dense implanter placement",
    href: "/services/qht",
    highlighted: true,
  },
];

const publishedPerGraftRows = [
  {
    label: "FUE Hair Transplant",
    rate: "₹50",
    note: "per graft",
    href: "/services/fue",
    highlighted: false,
  },
  {
    label: "Ultra Dense FUE",
    rate: "₹50",
    note: "per graft",
    href: "/services/ultradense",
    highlighted: false,
  },
  {
    label: "FUT Hair Transplant",
    rate: "₹70",
    note: "per graft",
    href: "/services/fut",
    highlighted: false,
  },
  {
    label: "Realdense (QHT)",
    rate: "₹100",
    note: "per graft",
    href: "/services/qht",
    highlighted: true,
  },
  {
    label: "Robotic Hair Transplant",
    rate: "₹100",
    note: "per graft",
    href: "/services/female",
    highlighted: false,
  },
];

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function CostEstimatorSection() {
  const [selectedStageId, setSelectedStageId] = useState<string>("grade-3-4");
  const [selectedTechniqueId, setSelectedTechniqueId] =
    useState<string>("fue");

  const activeStage =
    graftStages.find((s) => s.id === selectedStageId) ?? graftStages[1];
  const activeTechnique =
    techniqueRates.find((t) => t.id === selectedTechniqueId) ??
    techniqueRates[0];

  const minEstimate = activeStage.minGrafts * activeTechnique.ratePerGraft;
  const maxEstimate = activeStage.maxGrafts * activeTechnique.ratePerGraft;

  return (
    <section
      id="cost-estimator"
      className="relative w-full bg-white py-14 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <p className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.22em] text-[#0066b3] mb-2.5">
            COST CALCULATOR &amp; RATES
          </p>
          <h2 className="text-[26px] sm:text-[36px] lg:text-[44px] font-extrabold tracking-[-0.03em] leading-[1.15] text-[#001e56]">
            Estimate Your Hair Transplant{" "}
            <span className="text-[#0066b3]">Investment</span>
          </h2>
          <p className="mt-3.5 text-[14.5px] sm:text-[16px] leading-[1.7] text-[#475569]">
            Select your coverage area and preferred method to preview an
            indicative budget based on our published per-graft rates, then review
            the complete clinic rate table alongside it.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Interactive Graft & Cost Estimator */}
          <div className="lg:col-span-7 rounded-[24px] sm:rounded-[28px] bg-[#f6fbff] border border-[#d5eaf7] p-5 sm:p-7 lg:p-8 shadow-[0_8px_30px_rgba(0,30,86,0.06)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-[#001e56] text-white flex items-center justify-center shrink-0">
                <Calculator className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-[18px] sm:text-[20px] font-bold text-[#001e56] leading-tight">
                  Interactive Cost Estimator
                </h3>
                <p className="text-[13px] text-[#475569]">
                  Choose coverage zone and technique
                </p>
              </div>
            </div>

            {/* Step 1: Coverage Zone */}
            <fieldset className="mb-6">
              <legend className="text-[13.5px] font-bold text-[#001e56] mb-3">
                1. Select hair loss stage or coverage area
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {graftStages.map((stage) => {
                  const isSelected = stage.id === selectedStageId;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setSelectedStageId(stage.id)}
                      aria-pressed={isSelected}
                      className={`text-left rounded-2xl p-3.5 min-h-[44px] border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] focus-visible:ring-offset-2 ${
                        isSelected
                          ? "bg-[#001e56] text-white border-[#001e56] shadow-md"
                          : "bg-white text-[#001e56] border-[#d5eaf7] hover:border-[#0066b3]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[14px] font-bold leading-snug">
                          {stage.label}
                        </span>
                        <span
                          className={`text-[11px] font-bold px-2 py-0.5 rounded-md shrink-0 ${
                            isSelected
                              ? "bg-white/15 text-[#7dd3fc]"
                              : "bg-[#e9f4fd] text-[#0066b3]"
                          }`}
                        >
                          {stage.sublabel}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-[12px] ${
                          isSelected ? "text-white/80" : "text-[#475569]"
                        }`}
                      >
                        {stage.minGrafts.toLocaleString("en-IN")} to{" "}
                        {stage.maxGrafts.toLocaleString("en-IN")} grafts
                      </p>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 2: Technique */}
            <fieldset className="mb-7">
              <legend className="text-[13.5px] font-bold text-[#001e56] mb-3">
                2. Select restoration technique
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {techniqueRates.map((tech) => {
                  const isSelected = tech.id === selectedTechniqueId;
                  return (
                    <button
                      key={tech.id}
                      type="button"
                      onClick={() => setSelectedTechniqueId(tech.id)}
                      aria-pressed={isSelected}
                      className={`text-left rounded-2xl p-3.5 min-h-[44px] border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] focus-visible:ring-offset-2 ${
                        isSelected
                          ? "bg-[#e3f4fd] border-2 border-[#0066b3] shadow-sm"
                          : "bg-white border-[#d5eaf7] hover:border-[#0066b3]"
                      }`}
                    >
                      <div className="text-[14px] font-bold text-[#001e56]">
                        {tech.label}
                      </div>
                      <div className="mt-1 text-[13px] font-extrabold text-[#0066b3]">
                        Starts at ₹{tech.ratePerGraft}/graft
                      </div>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Live Estimate Output Box */}
            <div
              className="rounded-2xl bg-[#001e56] text-white p-5 sm:p-6"
              aria-live="polite"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/15">
                <div>
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#7dd3fc] block">
                    INDICATIVE COST RANGE
                  </span>
                  <p className="mt-1 text-[24px] sm:text-[30px] font-extrabold tracking-tight text-white">
                    {formatInr(minEstimate)} - {formatInr(maxEstimate)}
                  </p>
                </div>

                <a
                  href="#consultation-form"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-xl bg-white text-[#001e56] font-bold text-[14px] hover:bg-[#e9f4fd] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#001e56]"
                >
                  <span>Get Exact Quote</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
                <div>
                  <span className="text-white/70 block text-[11.5px]">
                    Estimated Grafts
                  </span>
                  <span className="font-bold text-white">
                    {activeStage.minGrafts.toLocaleString("en-IN")} -{" "}
                    {activeStage.maxGrafts.toLocaleString("en-IN")} grafts
                  </span>
                </div>
                <div>
                  <span className="text-white/70 block text-[11.5px]">
                    Selected Technique
                  </span>
                  <span className="font-bold text-white">
                    {activeTechnique.label} (₹{activeTechnique.ratePerGraft}/graft)
                  </span>
                </div>
                <div>
                  <span className="text-white/70 block text-[11.5px]">
                    Target Coverage
                  </span>
                  <span className="font-bold text-white">
                    {activeStage.label}
                  </span>
                </div>
              </div>

              <p className="mt-4 flex items-start gap-2 text-[12px] leading-relaxed text-white/80">
                <Info
                  className="w-4 h-4 text-[#7dd3fc] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  {activeStage.description} Final graft count and exact pricing
                  are confirmed after a doctor evaluates your donor density and
                  scalp area.
                </span>
              </p>
            </div>
          </div>

          {/* Right: Published Per-Graft Rate Table */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="rounded-[22px] sm:rounded-[28px] bg-white border border-[#d5eaf7] shadow-[0_8px_32px_rgba(3,30,80,0.07)] overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-2 border-b border-[#e0eff8] bg-[#ebf5fd]">
                <div className="px-5 sm:px-6 py-4 flex items-center">
                  <span className="text-[13px] sm:text-[13.5px] font-bold text-[#001e56]">
                    Type of Hair Transplant
                  </span>
                </div>
                <div className="px-5 sm:px-6 py-4 border-l border-[#e0eff8] flex items-center">
                  <span className="text-[13px] sm:text-[13.5px] font-bold text-[#001e56]">
                    Cost per Graft at{" "}
                    <span className="text-[#0066b3]">RealDense</span>
                  </span>
                </div>
              </div>

              {/* Rows */}
              {publishedPerGraftRows.map((row, idx) => (
                <div
                  key={row.label}
                  className={`grid grid-cols-2 transition-colors ${
                    idx < publishedPerGraftRows.length - 1
                      ? "border-b border-[#e0eff8]"
                      : ""
                  } ${
                    row.highlighted
                      ? "bg-[#dff2fe]"
                      : "bg-white hover:bg-[#f5fbff]"
                  }`}
                >
                  <div className="px-5 sm:px-6 py-4 flex items-center">
                    <Link
                      href={row.href}
                      className={`text-[14.5px] sm:text-[15.5px] font-bold tracking-[-0.01em] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] rounded ${
                        row.highlighted ? "text-[#0061a8]" : "text-[#001e56]"
                      }`}
                    >
                      {row.label}
                    </Link>
                  </div>

                  <div
                    className={`px-5 sm:px-6 py-4 border-l flex items-center ${
                      row.highlighted ? "border-[#b5d9f0]" : "border-[#e0eff8]"
                    }`}
                  >
                    <span className="text-[13.5px] sm:text-[14.5px] font-medium text-[#334155] leading-snug">
                      Starts from{" "}
                      <span className="font-extrabold text-[#0061a8] text-[15.5px] sm:text-[16.5px]">
                        {row.rate}
                      </span>{" "}
                      {row.note}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Graft Guide Reference Card */}
            <div className="rounded-[22px] bg-[#edf7fe] border border-[#cdebfd] p-5 sm:p-6">
              <h3 className="text-[16px] font-bold text-[#001e56] mb-2">
                How grafts relate to total session cost
              </h3>
              <p className="text-[13.5px] leading-[1.65] text-[#475569] mb-4">
                One follicular graft typically contains 1 to 4 hairs. Your total
                cost combines the required graft count, the extraction method,
                and whether additional surgical complexity applies (such as
                unshaven or corrective repair cases).
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0066b3] hover:text-[#001e56] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] rounded"
              >
                <span>Compare all clinical techniques</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
