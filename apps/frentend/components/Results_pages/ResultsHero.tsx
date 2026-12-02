import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Users, Star, Clock, Sparkles } from "lucide-react";

const showcasePatients = [
  {
    id: "kashyap-left",
    name: "Kashyap D",
    imageSrc: "/images/hero/patient-kashyap.webp",
    widthClass: "w-[17%] max-w-[180px]",
    scaleClass: "scale-[0.88] opacity-90",
    radiusClass: "rounded-[12px] sm:rounded-[18px] lg:rounded-[22px]",
    zIndexClass: "z-0",
  },
  {
    id: "deepak",
    name: "Dipak M",
    imageSrc: "/images/hero/patient-deepak.webp",
    widthClass: "w-[20%] max-w-[215px]",
    scaleClass: "scale-[0.95]",
    radiusClass: "rounded-[14px] sm:rounded-[22px] lg:rounded-[26px]",
    zIndexClass: "z-10",
  },
  {
    id: "abhishek",
    name: "Abhishek P",
    imageSrc: "/images/hero/patient-abhishek.webp",
    isCenter: true,
    widthClass: "w-[23%] max-w-[255px]",
    scaleClass: "scale-100 sm:scale-105",
    radiusClass: "rounded-[16px] sm:rounded-[26px] lg:rounded-[30px]",
    zIndexClass: "z-20",
  },
  {
    id: "ranbeer",
    name: "Ranbir M",
    imageSrc: "/images/hero/patient-ranbeer.webp",
    widthClass: "w-[20%] max-w-[215px]",
    scaleClass: "scale-[0.95]",
    radiusClass: "rounded-[14px] sm:rounded-[22px] lg:rounded-[26px]",
    zIndexClass: "z-10",
  },
  {
    id: "kashyap-right",
    name: "Kashyap D",
    imageSrc: "/images/hero/patient-kashyap.webp",
    widthClass: "w-[17%] max-w-[180px]",
    scaleClass: "scale-[0.88] opacity-90",
    radiusClass: "rounded-[12px] sm:rounded-[18px] lg:rounded-[22px]",
    zIndexClass: "z-0",
  },
];

const outcomeStats = [
  {
    id: "patients",
    value: "2,000+",
    label: "Patients Treated",
    icon: Users,
    bg: "bg-[#0d2c8a]",
  },
  {
    id: "rating",
    value: "4.9/5",
    label: "Patient Satisfaction",
    icon: Star,
    bg: "bg-[#0066b3]",
  },
  {
    id: "onset",
    value: "3 to 4 Months",
    label: "Visible New Growth",
    icon: Clock,
    bg: "bg-[#0d2c8a]",
  },
  {
    id: "maturity",
    value: "12 to 18 Months",
    label: "Full Density Maturity",
    icon: Sparkles,
    bg: "bg-[#0066b3]",
  },
];

export default function ResultsHero() {
  return (
    <section className="relative isolate w-full bg-[#dff2fe] overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-10 sm:pb-14 lg:pb-16">
      {/* Background Image Layer matching service pages */}
      <div className="absolute inset-0 -z-10 w-full h-full select-none pointer-events-none overflow-hidden">
        <Image
          src="/Fut_page_images/fut-hero-background.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          quality={90}
        />
      </div>

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <p className="mb-2.5 sm:mb-3 text-[11px] sm:text-[13px] md:text-[14px] font-bold uppercase tracking-[0.22em] text-[#0066b3]">
          PATIENT TRANSFORMATIONS
        </p>

        <h1 className="text-[28px] sm:text-[42px] md:text-[52px] lg:text-[60px] font-extrabold tracking-[-0.03em] leading-[1.14] max-w-[900px] mx-auto px-2">
          <span className="text-[#001e56] block">Real Clinic Results.</span>
          <span className="text-[#0066b3] block mt-1 sm:mt-1.5">
            Natural Hairlines That Last.
          </span>
        </h1>

        <p className="mt-3.5 sm:mt-5 mb-6 sm:mb-8 max-w-[680px] mx-auto text-[14px] sm:text-[16px] md:text-[17px] font-medium leading-[1.65] text-[#001e56]/90 px-2">
          Inspect unedited before-and-after hair transplant transformations from
          Realdense Clinic across FUE, DHI, Sapphire FUE, crown coverage, and
          full-scalp restorations.
        </p>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-10">
          <a
            href="#transformations-gallery"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 sm:px-7 py-3.5 rounded-xl bg-[#001e56] text-white font-semibold text-[14.5px] sm:text-[15px] shadow-[0_8px_22px_rgba(0,30,86,0.22)] hover:bg-[#0c246c] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] focus-visible:ring-offset-2"
          >
            <span>Compare Before &amp; After</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <Link
            href="/treatment-cost"
            className="inline-flex items-center justify-center min-h-[44px] px-6 sm:px-7 py-3.5 rounded-xl bg-white/90 text-[#001e56] border border-[#94c6e8] font-semibold text-[14.5px] sm:text-[15px] hover:bg-white hover:border-[#0066b3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] focus-visible:ring-offset-2"
          >
            Estimate Treatment Cost
          </Link>
        </div>

        {/* Mobile 2x2 Patient Cards */}
        <div className="grid grid-cols-2 gap-3 w-full max-w-[380px] sm:hidden mb-6">
          {showcasePatients.slice(1, 5).map((card) => (
            <div
              key={card.id}
              className="relative aspect-[1192/1320] rounded-[16px] overflow-hidden border-2 border-white shadow-[0_8px_20px_rgba(0,30,86,0.14)]"
            >
              <Image
                src={card.imageSrc}
                alt={`${card.name} hair restoration result`}
                fill
                sizes="45vw"
                className="object-cover object-center"
                priority
              />
            </div>
          ))}
        </div>

        {/* Desktop 5-Card Patient Transformation Fan matching HomePage.tsx */}
        <div className="hidden sm:flex w-full items-center justify-center gap-3 lg:gap-5 px-4 mb-4">
          {showcasePatients.map((card) => (
            <div
              key={card.id}
              className={`relative shrink-0 overflow-hidden border-2 border-white bg-white/10 shadow-[0_8px_24px_rgba(0,30,86,0.14)] ${card.widthClass} ${card.radiusClass} ${card.scaleClass} ${card.zIndexClass}`}
            >
              <div className="relative aspect-[1192/1320] w-full">
                <Image
                  src={card.imageSrc}
                  alt={`${card.name} hair restoration result`}
                  fill
                  sizes="(max-width: 1024px) 22vw, 255px"
                  className="object-cover object-center"
                  priority={card.isCenter}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Metrics Anchor Bar */}
        <div className="mt-4 sm:mt-6 grid w-full max-w-[1060px] grid-cols-2 gap-x-3 gap-y-4 rounded-[22px] border border-white/25 bg-[#0c246c]/92 px-4 py-4 shadow-[0_12px_36px_rgba(2,30,80,0.22)] backdrop-blur-md sm:flex sm:items-center sm:justify-between sm:gap-4 sm:px-9 sm:py-[18px]">
          {outcomeStats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <React.Fragment key={stat.id}>
                {idx > 0 && (
                  <div
                    className="hidden h-10 w-px bg-white/20 sm:block"
                    aria-hidden="true"
                  />
                )}
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
                  <div
                    className={`flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-white/30 ${stat.bg} text-white shadow-sm`}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="text-[14.5px] sm:text-[18px] font-bold leading-tight tracking-tight text-white">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-[11px] sm:text-[12.5px] font-medium leading-tight text-sky-100">
                      {stat.label}
                    </div>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
