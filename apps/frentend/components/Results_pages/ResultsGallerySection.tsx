"use client";

import React, { useState, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, SlidersHorizontal } from "lucide-react";

interface CaseStudy {
  id: number;
  title: string;
  procedure: string;
  grafts: string;
  category: "Hairline" | "Crown" | "Full Restoration";
  techniqueTag: "FUE" | "DHI" | "Sapphire FUE";
  timeline: string;
  summary: string;
  beforeImg: string;
  afterImg: string;
  serviceHref: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: 1,
    title: "Hairline & Crown Restoration",
    procedure: "FUE Hair Transplant",
    grafts: "3,200 grafts",
    category: "Hairline",
    techniqueTag: "FUE",
    timeline: "12 Months Post-Op",
    summary:
      "Combined frontal hairline rebuilding and crown density restoration with natural single-hair feathering along the front edge.",
    beforeImg: "/images/transformations/case-01-before.webp",
    afterImg: "/images/transformations/case-01-after.webp",
    serviceHref: "/services/fue",
  },
  {
    id: 2,
    title: "Frontal Hairline Reconstruction",
    procedure: "DHI Hair Transplant",
    grafts: "1,800 grafts",
    category: "Hairline",
    techniqueTag: "DHI",
    timeline: "9 Months Post-Op",
    summary:
      "Direct implanter placement to close temple recession and build a dense, age-appropriate frontal frame without pre-made channel scars.",
    beforeImg: "/images/transformations/case-02-before.webp",
    afterImg: "/images/transformations/case-02-after.webp",
    serviceHref: "/services/qht",
  },
  {
    id: 3,
    title: "Vertex & Crown Density",
    procedure: "Sapphire FUE",
    grafts: "2,400 grafts",
    category: "Crown",
    techniqueTag: "Sapphire FUE",
    timeline: "11 Months Post-Op",
    summary:
      "Angled sapphire micro-channels engineered to match the natural spiral whorl of the crown for balanced overhead coverage.",
    beforeImg: "/images/transformations/case-03-before.webp",
    afterImg: "/images/transformations/case-03-after.webp",
    serviceHref: "/services/crown_hair",
  },
  {
    id: 4,
    title: "Full Upper-Scalp Restoration",
    procedure: "DHI High-Density Session",
    grafts: "4,100 grafts",
    category: "Full Restoration",
    techniqueTag: "DHI",
    timeline: "14 Months Post-Op",
    summary:
      "Comprehensive coverage across frontal, mid-scalp, and crown zones while maintaining uniform donor area appearance.",
    beforeImg: "/images/transformations/case-04-before.webp",
    afterImg: "/images/transformations/case-04-after.webp",
    serviceHref: "/services/ultradense",
  },
];

const filterOptions = [
  "All",
  "Hairline",
  "Crown",
  "Full Restoration",
  "FUE",
  "DHI",
] as const;

type FilterOption = (typeof filterOptions)[number];

function InteractiveSplitViewer({
  beforeImg,
  afterImg,
  title,
  position,
  onChangePosition,
  aspectClass = "aspect-[4/3.2]",
  priority = false,
}: {
  beforeImg: string;
  afterImg: string;
  title: string;
  position: number;
  onChangePosition: (val: number) => void;
  aspectClass?: string;
  priority?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
      onChangePosition(pct);
    },
    [onChangePosition]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    updateFromClientX(e.clientX);

    const onMove = (moveEvent: PointerEvent) => {
      moveEvent.preventDefault();
      updateFromClientX(moveEvent.clientX);
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };

    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      onChangePosition(Math.max(0, position - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      onChangePosition(Math.min(100, position + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      onChangePosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      onChangePosition(100);
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={`Before and after comparison slider for ${title}`}
      aria-valuenow={Math.round(position)}
      aria-valuemin={0}
      aria-valuemax={100}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onDragStart={(e) => e.preventDefault()}
      className={`relative ${aspectClass} w-full cursor-ew-resize touch-none select-none overflow-hidden bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56]`}
    >
      {/* AFTER Image */}
      <div className="pointer-events-none absolute inset-0 h-full w-full">
        <Image
          src={afterImg}
          alt={`After ${title}`}
          fill
          priority={priority}
          quality={90}
          sizes="(max-width: 768px) 100vw, 600px"
          className="object-cover object-center"
        />
      </div>

      {/* BEFORE Image */}
      <div
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{
          clipPath: `inset(0 ${100 - position}% 0 0)`,
          WebkitClipPath: `inset(0 ${100 - position}% 0 0)`,
        }}
      >
        <Image
          src={beforeImg}
          alt={`Before ${title}`}
          fill
          priority={priority}
          quality={90}
          sizes="(max-width: 768px) 100vw, 600px"
          className="object-cover object-center"
        />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 z-20 rounded-full bg-[#001e56]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
        BEFORE
      </span>

      <span className="pointer-events-none absolute right-3 top-3 z-20 rounded-full bg-[#0066b3] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
        AFTER
      </span>

      <div
        className="pointer-events-none absolute bottom-0 top-0 z-20 w-[2px] bg-white shadow-[0_0_8px_rgba(0,0,0,0.4)]"
        style={{ left: `calc(${position}% - 1px)` }}
      />

      <div
        className="pointer-events-none absolute top-1/2 z-30 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-[11px] font-bold text-[#001e56] shadow-[0_2px_10px_rgba(0,0,0,0.22)]"
        style={{ left: `${position}%` }}
      >
        <span className="select-none leading-none">‹›</span>
      </div>
    </div>
  );
}

export default function ResultsGallerySection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [spotlightId, setSpotlightId] = useState<number>(1);
  const [spotlightPos, setSpotlightPos] = useState<number>(50);
  const [cardPositions, setCardPositions] = useState<Record<number, number>>({
    1: 50,
    2: 50,
    3: 50,
    4: 50,
  });

  const filteredCases =
    activeFilter === "All"
      ? caseStudies
      : caseStudies.filter(
          (item) =>
            item.category === activeFilter || item.techniqueTag === activeFilter
        );

  const spotlightCase =
    filteredCases.find((item) => item.id === spotlightId) ??
    filteredCases[0] ??
    caseStudies[0];

  return (
    <section
      id="transformations-gallery"
      className="w-full bg-white py-14 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.22em] text-[#0066b3] mb-2.5">
              INTERACTIVE GALLERY
            </p>
            <h2 className="text-[26px] sm:text-[36px] lg:text-[44px] font-extrabold tracking-[-0.03em] leading-[1.15] text-[#001e56]">
              Compare Before &amp; After{" "}
              <span className="text-[#0066b3]">Case Studies</span>
            </h2>
            <p className="mt-3 text-[14.5px] sm:text-[16px] leading-[1.65] text-[#475569]">
              Drag any divider or use Left and Right arrow keys to inspect
              hairline design, crown density, and natural graft blending.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter patient results"
            className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none"
          >
            {filterOptions.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option)}
                  className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-full text-[13px] sm:text-[13.5px] font-semibold whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] focus-visible:ring-offset-2 ${
                    isActive
                      ? "bg-[#001e56] text-white shadow-sm"
                      : "bg-[#f1f8fe] text-[#001e56] border border-[#cdebfd] hover:border-[#0066b3]"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Case Spotlight */}
        <div className="rounded-[24px] sm:rounded-[28px] bg-[#f6fbff] border border-[#d5eaf7] p-4 sm:p-6 lg:p-8 shadow-[0_10px_32px_rgba(3,30,80,0.06)] mb-10 sm:mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-[20px] overflow-hidden border border-[#dcebf7] shadow-sm">
                <InteractiveSplitViewer
                  beforeImg={spotlightCase.beforeImg}
                  afterImg={spotlightCase.afterImg}
                  title={spotlightCase.title}
                  position={spotlightPos}
                  onChangePosition={setSpotlightPos}
                  aspectClass="aspect-[4/3.2]"
                  priority
                />
              </div>

              {/* Quick Split Presets */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#475569]">
                  <SlidersHorizontal className="w-4 h-4 text-[#0066b3]" aria-hidden="true" />
                  Quick comparison view:
                </span>
                <div className="flex items-center gap-2">
                  {[
                    { label: "Before", val: 100 },
                    { label: "50 / 50", val: 50 },
                    { label: "After", val: 0 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setSpotlightPos(preset.val)}
                      className={`min-h-[36px] px-3 py-1 rounded-lg text-[12px] font-bold cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] ${
                        Math.round(spotlightPos) === preset.val
                          ? "bg-[#001e56] text-white"
                          : "bg-white text-[#001e56] border border-[#cbd5e1] hover:border-[#0066b3]"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <span className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#0066b3] mb-2">
                CASE SPOTLIGHT
              </span>
              <h3 className="text-[22px] sm:text-[28px] lg:text-[32px] font-extrabold text-[#001e56] leading-tight">
                {spotlightCase.title}
              </h3>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-white border border-[#dcebf7] p-3">
                  <span className="text-[11px] font-semibold text-[#475569] block">
                    Procedure
                  </span>
                  <span className="text-[13.5px] font-bold text-[#001e56] mt-0.5 block">
                    {spotlightCase.procedure}
                  </span>
                </div>
                <div className="rounded-xl bg-white border border-[#dcebf7] p-3">
                  <span className="text-[11px] font-semibold text-[#475569] block">
                    Graft Count
                  </span>
                  <span className="text-[13.5px] font-bold text-[#0066b3] mt-0.5 block">
                    {spotlightCase.grafts}
                  </span>
                </div>
                <div className="rounded-xl bg-white border border-[#dcebf7] p-3">
                  <span className="text-[11px] font-semibold text-[#475569] block">
                    Outcome Window
                  </span>
                  <span className="text-[13.5px] font-bold text-[#001e56] mt-0.5 block">
                    {spotlightCase.timeline}
                  </span>
                </div>
              </div>

              <p className="mt-5 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#475569]">
                {spotlightCase.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#consultation-form"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-xl bg-[#001e56] text-white font-semibold text-[14px] hover:bg-[#0c246c] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] focus-visible:ring-offset-2"
                >
                  <span>Request Similar Plan</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  href={spotlightCase.serviceHref}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 rounded-xl bg-white text-[#001e56] border border-[#cbd5e1] font-semibold text-[14px] hover:border-[#0066b3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56]"
                >
                  View Technique Details
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* All Verified Case Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {filteredCases.map((item) => {
            const isSpotlight = spotlightCase.id === item.id;
            return (
              <article
                key={item.id}
                className={`rounded-[22px] bg-white overflow-hidden flex flex-col justify-between transition-all ${
                  isSpotlight
                    ? "border-2 border-[#0066b3] shadow-[0_10px_28px_rgba(0,102,179,0.14)]"
                    : "border border-[#dcebf7] shadow-[0_6px_20px_rgba(3,30,80,0.05)] hover:shadow-[0_10px_28px_rgba(3,30,80,0.1)]"
                }`}
              >
                <InteractiveSplitViewer
                  beforeImg={item.beforeImg}
                  afterImg={item.afterImg}
                  title={item.title}
                  position={cardPositions[item.id] ?? 50}
                  onChangePosition={(val) =>
                    setCardPositions((prev) => ({ ...prev, [item.id]: val }))
                  }
                  aspectClass="aspect-[4/3.3]"
                />

                <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0066b3]">
                        {item.techniqueTag}
                      </span>
                      <span className="text-[11.5px] font-semibold text-[#475569]">
                        {item.grafts}
                      </span>
                    </div>
                    <h3 className="text-[16px] font-bold text-[#001e56] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[12.5px] text-[#475569]">
                      {item.timeline}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSpotlightId(item.id);
                      setSpotlightPos(50);
                    }}
                    className={`mt-4 w-full min-h-[44px] rounded-xl text-[13px] font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] ${
                      isSpotlight
                        ? "bg-[#001e56] text-white"
                        : "bg-[#edf7fe] text-[#001e56] hover:bg-[#dff2fe]"
                    }`}
                  >
                    {isSpotlight ? "Viewing in Spotlight" : "Inspect Case"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
