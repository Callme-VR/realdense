import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Users, ShieldCheck, Star, ClipboardCheck, ArrowRight } from "lucide-react";

const clinicMetrics = [
  {
    id: "patients",
    value: "2,000+",
    label: "Patients Treated",
    icon: Users,
    accentBg: "bg-[#0d2c8a]",
  },
  {
    id: "experience",
    value: "10+ Years",
    label: "Clinical Experience",
    icon: ShieldCheck,
    accentBg: "bg-[#0066b3]",
  },
  {
    id: "rating",
    value: "4.9/5",
    label: "Patient Satisfaction",
    icon: Star,
    accentBg: "bg-[#0d2c8a]",
  },
  {
    id: "plans",
    value: "Personalised",
    label: "Treatment Plans",
    icon: ClipboardCheck,
    accentBg: "bg-[#0066b3]",
  },
];

export default function AboutHero() {
  return (
    <section className="relative isolate w-full bg-[#dff2fe] min-h-[580px] sm:min-h-[650px] lg:min-h-[710px] flex flex-col justify-between overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-10 sm:pb-14 lg:pb-16">
      {/* Background Image Layer matching Realdense service pages */}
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

      {/* Main Centered Hero Content */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center my-auto">
        <p className="mb-2.5 sm:mb-3 text-[11px] sm:text-[13px] md:text-[14px] font-bold uppercase tracking-[0.22em] text-[#0066b3]">
          ABOUT REALDENSE CLINIC
        </p>

        <h1 className="text-[28px] sm:text-[42px] md:text-[52px] lg:text-[60px] font-extrabold tracking-[-0.03em] leading-[1.14] text-center max-w-[900px] mx-auto px-2">
          <span className="text-[#001e56] block">Surgical Precision.</span>
          <span className="text-[#0066b3] block mt-1 sm:mt-1.5">
            Hair Restoration Built Around You.
          </span>
        </h1>

        <p className="mt-4 sm:mt-5 mb-7 sm:mb-9 max-w-[680px] mx-auto text-[14px] sm:text-[16px] md:text-[17px] font-medium leading-[1.65] text-[#001e56]/90 px-2">
          Based in Bandra West, Mumbai, Realdense brings together dedicated hair
          restoration surgeons, dermatologists, and clinical care coordinators to
          deliver natural hairline design and transparent treatment plans.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-10">
          <a
            href="#consultation-form"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 sm:px-7 py-3.5 rounded-xl bg-[#001e56] text-white font-semibold text-[14.5px] sm:text-[15px] shadow-[0_8px_22px_rgba(0,30,86,0.22)] hover:bg-[#0c246c] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] focus-visible:ring-offset-2"
          >
            <span>Book a Consultation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <Link
            href="/services"
            className="inline-flex items-center justify-center min-h-[44px] px-6 sm:px-7 py-3.5 rounded-xl bg-white/90 text-[#001e56] border border-[#94c6e8] font-semibold text-[14.5px] sm:text-[15px] hover:bg-white hover:border-[#0066b3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] focus-visible:ring-offset-2"
          >
            Explore Treatments
          </Link>
        </div>
      </div>

      {/* Clinical Metrics Anchor Bar matching HomePage.tsx */}
      <div className="relative z-10 w-full max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-3 gap-y-4 rounded-[22px] border border-white/25 bg-[#0c246c]/92 px-4 py-4 shadow-[0_12px_36px_rgba(2,30,80,0.22)] backdrop-blur-md sm:flex sm:items-center sm:justify-between sm:gap-4 sm:px-9 sm:py-[18px]">
          {clinicMetrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <React.Fragment key={metric.id}>
                {idx > 0 && (
                  <div
                    className="hidden h-10 w-px bg-white/20 sm:block"
                    aria-hidden="true"
                  />
                )}
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
                  <div
                    className={`flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-white/30 ${metric.accentBg} text-white shadow-sm`}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="text-[15px] sm:text-[20px] font-bold leading-tight tracking-tight text-white">
                      {metric.value}
                    </div>
                    <div className="mt-0.5 text-[11px] sm:text-[13px] font-medium leading-tight text-sky-100">
                      {metric.label}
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
