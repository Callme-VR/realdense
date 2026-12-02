"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { User, ChevronDown, CheckCircle2 } from "lucide-react";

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

export default function TreatmentCostHero() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(
    countryList[0]
  );
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setCountryDropdownOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setCountryDropdownOpen(false);
      }
    }

    if (countryDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [countryDropdownOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedName = fullName.trim();
    const cleanedPhone = phone.replace(/\s+/g, "");

    if (!cleanedName || cleanedPhone.length < 7) {
      setErrorMsg("Enter your name and a valid phone number.");
      return;
    }

    setErrorMsg("");
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFullName("");
        setPhone("");
      }, 4500);
    }, 600);
  };

  return (
    <section className="relative isolate w-full bg-[#dff2fe] min-h-[600px] sm:min-h-[680px] lg:min-h-[740px] flex flex-col justify-between overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-10 sm:pb-14 lg:pb-16">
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

      {/* Main Hero Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center my-auto">
        <p className="mb-2 sm:mb-3 text-[11px] sm:text-[13px] md:text-[14px] font-bold uppercase tracking-[0.22em] text-[#0066b3]">
          TRANSPARENT PRICING
        </p>

        <h1 className="text-[28px] sm:text-[42px] md:text-[52px] lg:text-[60px] font-extrabold tracking-[-0.03em] leading-[1.14] text-center max-w-[920px] mx-auto px-2">
          <span className="text-[#001e56] block">Hair Transplant</span>
          <span className="text-[#0066b3] block mt-1 sm:mt-1.5">
            Treatment Cost in India
          </span>
        </h1>

        <p className="mt-3.5 sm:mt-5 mb-6 sm:mb-8 max-w-[680px] mx-auto text-[14px] sm:text-[16px] md:text-[17px] font-medium leading-[1.6] text-[#001e56]/90 px-2">
          Clear per-graft rates starting from ₹50 and complete session packages
          starting from ₹65,000, with every step of your plan explained before
          treatment begins.
        </p>

        {/* Primary Anchor Links */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-7 sm:mb-9">
          <a
            href="#cost-estimator"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-xl bg-[#001e56] text-white font-semibold text-[14.5px] sm:text-[15px] shadow-[0_8px_22px_rgba(0,30,86,0.22)] hover:bg-[#0c246c] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] focus-visible:ring-offset-2"
          >
            Estimate Your Cost
          </a>
          <a
            href="#procedure-packages"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-xl bg-white/90 text-[#001e56] border border-[#94c6e8] font-semibold text-[14.5px] sm:text-[15px] hover:bg-white hover:border-[#0066b3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] focus-visible:ring-offset-2"
          >
            View Package Pricing
          </a>
        </div>

        {/* Social Proof Row */}
        <div className="flex items-center justify-center flex-wrap gap-x-3.5 sm:gap-x-4 gap-y-2 mb-8 sm:mb-10">
          <div className="flex items-center -space-x-2.5 sm:-space-x-3">
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-white shadow-sm ring-1 ring-black/5">
              <Image
                src="/images/reviews/amit-sharma.webp"
                alt="Amit Sharma, Realdense patient"
                fill
                className="object-cover"
                sizes="36px"
              />
            </div>
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-white shadow-sm ring-1 ring-black/5 z-10">
              <Image
                src="/images/reviews/patient-1.webp"
                alt="Realdense hair restoration patient"
                fill
                className="object-cover"
                sizes="36px"
              />
            </div>
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-white shadow-sm ring-1 ring-black/5 z-20">
              <Image
                src="/images/reviews/rohan-mehta.webp"
                alt="Rohan Mehta, Realdense patient"
                fill
                className="object-cover"
                sizes="36px"
              />
            </div>
          </div>

          <p className="text-[13.5px] sm:text-[14.5px] text-[#334155]">
            <strong className="font-bold text-[#001e56]">2,000+</strong> happy
            patients
          </p>

          <span
            className="hidden sm:inline-block w-[1px] h-4 bg-[#94a3b8] mx-0.5"
            aria-hidden="true"
          />

          <div className="flex items-center gap-1.5">
            <div
              className="flex items-center gap-0.5 text-[#d97706]"
              aria-hidden="true"
            >
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-[13.5px] sm:text-[14.5px] text-[#334155]">
              <strong className="font-bold text-[#001e56]">4.9/5</strong> rating
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Floating Callback Bar */}
      <div className="relative z-20 w-full max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 mt-2 sm:mt-4">
        <div className="relative rounded-[20px] sm:rounded-[24px] bg-[#1a3b83] shadow-[0_16px_40px_rgba(15,35,95,0.22)] border border-white/15 p-3.5 sm:p-4 md:p-5 lg:px-7 lg:py-4">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col lg:flex-row items-center gap-3 sm:gap-4 lg:gap-4.5 w-full"
          >
            <div className="shrink-0 text-center lg:text-left w-full lg:w-auto mb-1 lg:mb-0">
              <div className="inline-block">
                <span className="text-white font-semibold text-[15px] sm:text-[16px] tracking-[-0.01em]">
                  Request a Cost Callback
                </span>
                <div className="w-11 h-[2px] bg-white/95 rounded-full mt-1 mx-auto lg:mx-0" />
              </div>
            </div>

            {/* Full Name */}
            <div className="relative w-full lg:flex-1 lg:max-w-[280px]">
              <label htmlFor="cost-hero-name" className="sr-only">
                Full name
              </label>
              <div className="relative flex items-center bg-white/[0.1] hover:bg-white/[0.14] focus-within:bg-white/[0.16] border border-white/25 focus-within:border-white/70 rounded-xl transition-all duration-200 h-[48px] px-3.5">
                <User
                  className="w-4 h-4 text-white/80 shrink-0 mr-2.5"
                  aria-hidden="true"
                />
                <input
                  id="cost-hero-name"
                  type="text"
                  name="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full name"
                  required
                  className="w-full bg-transparent text-white text-[14px] sm:text-[14.5px] placeholder-white/75 focus:outline-none"
                />
              </div>
            </div>

            {/* Phone with Country Code */}
            <div
              ref={dropdownRef}
              className="relative w-full lg:flex-1 lg:max-w-[320px]"
            >
              <label htmlFor="cost-hero-phone" className="sr-only">
                Phone number
              </label>
              <div className="relative flex items-center bg-white/[0.1] hover:bg-white/[0.14] focus-within:bg-white/[0.16] border border-white/25 focus-within:border-white/70 rounded-xl transition-all duration-200 h-[48px] px-3">
                <button
                  type="button"
                  onClick={() => setCountryDropdownOpen(!countryDropdownOpen)}
                  className="flex items-center gap-1.5 text-white text-[14px] font-medium shrink-0 pr-2.5 min-h-[44px] hover:opacity-90 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-lg"
                  aria-label="Select country dial code"
                  aria-expanded={countryDropdownOpen}
                >
                  <span className="text-[17px] leading-none" aria-hidden="true">
                    {selectedCountry.flag}
                  </span>
                  <span className="text-[13.5px] font-medium">
                    {selectedCountry.dialCode}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-white/80 transition-transform duration-200 ${
                      countryDropdownOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  className="w-[1px] h-5 bg-white/25 mr-2.5 shrink-0"
                  aria-hidden="true"
                />

                <input
                  id="cost-hero-phone"
                  type="tel"
                  name="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter phone number"
                  required
                  className="w-full bg-transparent text-white text-[14px] sm:text-[14.5px] placeholder-white/75 focus:outline-none"
                />

                {countryDropdownOpen && (
                  <div
                    role="listbox"
                    aria-label="Country dial codes"
                    className="absolute bottom-full left-0 mb-2 w-56 bg-white rounded-2xl shadow-[0_16px_40px_rgba(15,23,42,0.25)] border border-slate-200 py-2 z-50 text-[#001e56] max-h-56 overflow-y-auto"
                  >
                    {countryList.map((country) => (
                      <button
                        key={country.code}
                        type="button"
                        role="option"
                        aria-selected={selectedCountry.code === country.code}
                        onClick={() => {
                          setSelectedCountry(country);
                          setCountryDropdownOpen(false);
                        }}
                        className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-[13.5px] transition-colors cursor-pointer text-left ${
                          selectedCountry.code === country.code
                            ? "bg-[#e0f2fe] text-[#0066b3] font-semibold"
                            : "hover:bg-slate-50 text-[#001e56]"
                        }`}
                      >
                        <span className="text-[17px]" aria-hidden="true">
                          {country.flag}
                        </span>
                        <span className="font-medium text-[13.5px]">
                          {country.name}
                        </span>
                        <span className="text-[#475569] text-xs ml-auto font-mono">
                          {country.dialCode}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="w-full lg:w-auto shrink-0">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full lg:w-[150px] h-[48px] bg-white hover:bg-[#e9f4fd] text-[#001e56] font-bold text-[15px] rounded-xl shadow-md transition-all duration-200 active:scale-[0.98] flex items-center justify-center cursor-pointer select-none disabled:opacity-75 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a3b83]"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2 text-[14px]">
                    <span className="w-4 h-4 border-2 border-[#001e56] border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </span>
                ) : isSubmitted ? (
                  <span className="flex items-center gap-1.5 text-emerald-700 font-semibold text-[14px]">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    Received
                  </span>
                ) : (
                  "Get Callback"
                )}
              </button>
            </div>
          </form>

          {errorMsg && (
            <p
              role="alert"
              className="mt-2.5 text-[13px] text-[#fde68a] text-center lg:text-left font-medium"
            >
              {errorMsg}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
