"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { User, ChevronDown, CheckCircle2 } from "lucide-react";
import { submitLead } from "@/lib/leadsApi";

export interface CrownHairHeroProps {
  eyebrow?: string;
  titleLine1?: string;
  titleLine2?: string;
  description?: string;
  patientCount?: string;
  ratingScore?: string;
  onSubmitCallback?: (data: {
    fullName: string;
    phone: string;
    countryCode: string;
  }) => void;
}

interface CountryOption {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
}

const countryList: CountryOption[] = [
  { code: "IN", name: "India", dialCode: "+91", flag: "🇮🇳" },
  { code: "US", name: "United States", dialCode: "+1", flag: "🇺🇸" },
  { code: "GB", name: "United Kingdom", dialCode: "+44", flag: "🇬🇧" },
  { code: "AE", name: "UAE", dialCode: "+971", flag: "🇦🇪" },
  { code: "AU", name: "Australia", dialCode: "+61", flag: "🇦🇺" },
  { code: "CA", name: "Canada", dialCode: "+1", flag: "🇨🇦" },
];

export default function CrownHairHero({
  eyebrow = "CROWN HAIR TRANSPLANT",
  titleLine1 = "Crown Hair Transplant",
  titleLine2 = "Fuller Crown Coverage, Natural–Looking Results",
  description = "Restore thinning crown areas with a personalised hair transplant designed to improve density and blend naturally with existing hair.",
  patientCount = "2,000+",
  ratingScore = "4.9/5",
  onSubmitCallback,
}: CrownHairHeroProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(
    countryList[0]
  );
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close country dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setCountryDropdownOpen(false);
      }
    }
    if (countryDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [countryDropdownOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;

    setIsSubmitting(true);
    try {
      if (onSubmitCallback) {
        onSubmitCallback({
          fullName: fullName.trim(),
          phone: phone.trim(),
          countryCode: selectedCountry.dialCode,
        });
      }

      await submitLead({
        fullName: fullName.trim(),
        phone: phone.trim(),
        countryCode: selectedCountry.dialCode,
      });

      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFullName("");
        setPhone("");
      }, 4000);
    } catch (err) {
      console.error("Failed to submit callback:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative isolate w-full bg-[#dff2fe] min-h-0 sm:min-h-[720px] lg:min-h-[780px] xl:min-h-[840px] flex flex-col justify-start sm:justify-between overflow-hidden pt-20 sm:pt-32 lg:pt-36 pb-8 sm:pb-14 lg:pb-16">
      {/* ── Background Image Layer ── */}
      <div className="absolute inset-0 -z-10 w-full h-full select-none pointer-events-none overflow-hidden">
        <Image
          src="/Fut_page_images/fut-hero-background.webp"
          alt="Crown Hair Transplant Background"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1920px"
          className="object-cover object-center"
          quality={100}
        />
      </div>

      {/* ── Main Hero Content (Centered) ── */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center my-0 sm:my-auto">
        {/* Eyebrow / Kicker */}
        <p className="mb-2 sm:mb-3 font-['Plus_Jakarta_Sans'] text-[10.5px] sm:text-[13px] md:text-[14px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#00A3FF]">
          {eyebrow}
        </p>

        {/* Headline */}
        <h1 className="font-['Plus_Jakarta_Sans'] tracking-[-0.03em] leading-[1.12] sm:leading-[1.15] text-center max-w-[1100px] mx-auto px-2">
          <span className="text-[#001e56] font-extrabold text-[26px] sm:text-[42px] md:text-[52px] lg:text-[60px] xl:text-[64px] block">
            {titleLine1}
          </span>
          <span className="text-[#00A3FF] font-extrabold text-[20px] sm:text-[30px] md:text-[38px] lg:text-[45px] xl:text-[49px] block mt-0.5 sm:mt-2 sm:whitespace-nowrap">
            {titleLine2}
          </span>
        </h1>

        {/* Subtitle / Description */}
        <p className="mt-2.5 sm:mt-4 mb-5 sm:mb-8 max-w-[310px] sm:max-w-[660px] mx-auto font-['Plus_Jakarta_Sans'] text-[12.5px] sm:text-[16px] md:text-[17px] font-normal sm:font-medium leading-[1.45] sm:leading-[1.6] text-[#475569] sm:text-[#1b3a6b] px-2">
          {description}
        </p>

        {/* Social Proof Pill (Avatars, count, stars, rating) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-y-2 sm:gap-x-4 mb-6 sm:mb-10 lg:mb-12">
          {/* Row 1 on mobile: Avatars + Happy Patients Count */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            {/* 3 Overlapping Patient Avatars */}
            <div className="flex items-center -space-x-2 sm:-space-x-3">
              <div className="relative w-7 h-7 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-white shadow-xs ring-1 ring-black/5">
                <Image
                  src="/images/reviews/amit-sharma.webp"
                  alt="Patient review"
                  fill
                  className="object-cover"
                  sizes="36px"
                />
              </div>
              <div className="relative w-7 h-7 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-white shadow-xs ring-1 ring-black/5 z-10">
                <Image
                  src="/images/reviews/patient-1.webp"
                  alt="Patient review"
                  fill
                  className="object-cover"
                  sizes="36px"
                />
              </div>
              <div className="relative w-7 h-7 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-white shadow-xs ring-1 ring-black/5 z-20">
                <Image
                  src="/images/reviews/rohan-mehta.webp"
                  alt="Patient review"
                  fill
                  className="object-cover"
                  sizes="36px"
                />
              </div>
            </div>

            {/* Happy Patients Count */}
            <p className="font-['Plus_Jakarta_Sans'] text-[13px] sm:text-[14.5px] text-[#475569]">
              <strong className="font-bold text-[#001e56]">{patientCount}</strong>{" "}
              happy patients
            </p>
          </div>

          {/* Horizontal Divider (Mobile only) */}
          <div
            className="sm:hidden w-24 h-[1px] bg-[#cbd5e1] my-0.5"
            aria-hidden="true"
          />

          {/* Vertical Divider (Desktop only) */}
          <span
            className="hidden sm:inline-block w-[1px] h-4 bg-[#cbd5e1] mx-0.5"
            aria-hidden="true"
          />

          {/* Row 2 on mobile: Star Rating */}
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5 text-[#f59e0b]">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current text-[#f59e0b]"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="font-['Plus_Jakarta_Sans'] text-[13px] sm:text-[14.5px] text-[#475569]">
              <strong className="font-bold text-[#001e56]">{ratingScore}</strong>{" "}
              rating
            </p>
          </div>
        </div>
      </div>

      {/* ── Bottom Floating "Request a Callback" Form Bar ── */}
      <div
        id="callback-form"
        className="relative z-20 w-full max-w-[325px] sm:max-w-[1040px] mx-auto px-0 sm:px-6 lg:px-8 mt-1 sm:mt-6"
      >
        <div className="relative rounded-[18px] sm:rounded-[24px] bg-gradient-to-b from-[#082a77] via-[#10378b] to-[#1c499d] sm:from-transparent sm:to-transparent sm:bg-[#1a3b83] shadow-[0_14px_36px_rgba(15,35,95,0.28)] sm:shadow-[0_16px_40px_rgba(15,35,95,0.22)] border border-white/15 sm:border-white/10 p-4 sm:p-4 md:p-5 lg:px-7 lg:py-4">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col lg:flex-row items-center gap-2.5 sm:gap-4 lg:gap-4.5 w-full"
          >
            {/* "Request a Callback" with underline */}
            <div className="shrink-0 text-left w-full lg:w-auto mb-1 sm:mb-1 lg:mb-0">
              <div className="inline-block">
                <span className="font-['Plus_Jakarta_Sans'] text-white font-semibold text-[14.5px] sm:text-[16px] tracking-[-0.01em]">
                  Request a Callback
                </span>
                <div className="w-8 sm:w-11 h-[2px] bg-white/95 rounded-full mt-1 sm:mt-1" />
              </div>
            </div>

            {/* Input 1: Full Name */}
            <div className="relative w-full lg:flex-1 lg:max-w-[280px]">
              <div className="flex items-center w-full h-[42px] sm:h-[48px] rounded-xl bg-white/[0.08] hover:bg-white/[0.12] focus-within:bg-white/[0.14] border border-white/20 focus-within:border-white/50 px-3 sm:px-3.5 transition-all duration-200">
                <User className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-white/70 shrink-0 mr-2 sm:mr-2.5" />
                <input
                  type="text"
                  placeholder="Full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-transparent font-['Plus_Jakarta_Sans'] text-white placeholder-white/60 text-[13px] sm:text-[14px] focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Input 2: Country Flag/Code Dropdown + Phone Number */}
            <div className="relative w-full lg:flex-1 lg:max-w-[340px]">
              <div className="flex items-center w-full h-[42px] sm:h-[48px] rounded-xl bg-white/[0.08] hover:bg-white/[0.12] focus-within:bg-white/[0.14] border border-white/20 focus-within:border-white/50 px-2.5 sm:px-3 transition-all duration-200">
                {/* Country selector button */}
                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setCountryDropdownOpen(!countryDropdownOpen)}
                    className="flex items-center gap-1 sm:gap-1.5 pr-2 sm:pr-2.5 text-white text-[12.5px] sm:text-[13.5px] font-medium border-r border-white/25 hover:opacity-90 focus:outline-none cursor-pointer"
                    aria-label="Select Country Code"
                  >
                    <span className="text-[15px] sm:text-base leading-none select-none">
                      {selectedCountry.flag}
                    </span>
                    <span className="font-['Plus_Jakarta_Sans'] font-semibold">
                      {selectedCountry.dialCode}
                    </span>
                    <ChevronDown className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/70 opacity-80" />
                  </button>

                  {/* Country Selector Dropdown */}
                  {countryDropdownOpen && (
                    <div className="absolute top-[calc(100%+8px)] left-0 z-50 w-52 bg-white rounded-xl shadow-xl border border-slate-100 py-1.5 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                      <div className="max-h-56 overflow-y-auto">
                        {countryList.map((country) => (
                          <button
                            key={country.code}
                            type="button"
                            onClick={() => {
                              setSelectedCountry(country);
                              setCountryDropdownOpen(false);
                            }}
                            className={`w-full flex items-center gap-2.5 px-3 py-2 text-left text-xs font-['Plus_Jakarta_Sans'] hover:bg-sky-50 transition-colors ${
                              selectedCountry.code === country.code
                                ? "bg-sky-50 text-[#00A3FF] font-semibold"
                                : "text-slate-700"
                            }`}
                          >
                            <span className="text-base">{country.flag}</span>
                            <span className="flex-1 truncate">
                              {country.name}
                            </span>
                            <span className="text-slate-400 font-mono text-[11px]">
                              {country.dialCode}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Phone Input */}
                <input
                  type="tel"
                  placeholder="Enter number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-transparent pl-3 font-['Plus_Jakarta_Sans'] text-white placeholder-white/60 text-[13px] sm:text-[14px] focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="w-full lg:w-auto shrink-0 mt-1 sm:mt-0">
              <button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className="w-full lg:w-auto min-w-[140px] h-[40px] sm:h-[48px] px-7 rounded-xl bg-white hover:bg-slate-50 active:scale-[0.98] text-[#001e56] font-['Plus_Jakarta_Sans'] font-bold text-[14px] sm:text-[15px] shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-all duration-200 cursor-pointer disabled:opacity-85 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span className="inline-block w-4 h-4 border-2 border-[#001e56]/30 border-t-[#001e56] rounded-full animate-spin" />
                ) : isSubmitted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span className="text-emerald-700">Submitted</span>
                  </>
                ) : (
                  "Submit"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

