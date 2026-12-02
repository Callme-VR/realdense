"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AlertCircle, CheckCircle2, ChevronDown, Lock } from "lucide-react";
import { submitLead } from "@/lib/leadsApi";

const COUNTRY_CODES = ["+91", "+1", "+44", "+971", "+61", "+65"];

/**
 * Home page Inquiry Form section styled with Realdense's navy/cyan/tint palette
 * and structured cleanly for mobile through wide desktop screens.
 */
export default function InquirySection() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const combinedName = `${firstName} ${lastName}`.trim();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (combinedName.length < 2) {
      setErrorMsg("Please enter your first name (at least 2 characters).");
      return;
    }

    if (phone.trim().length < 6) {
      setErrorMsg("Please enter a valid phone number (at least 6 digits).");
      return;
    }

    setLoading(true);
    try {
      await submitLead({
        fullName: combinedName,
        countryCode,
        phone,
        email,
        message,
        sourcePage: "/#inquiry",
      });
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to send your inquiry right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setFirstName("");
    setLastName("");
    setPhone("");
    setEmail("");
    setMessage("");
    setErrorMsg(null);
  };

  return (
    <section
      id="inquiry"
      aria-labelledby="home-inquiry-heading"
      className="relative w-full overflow-x-hidden bg-[#eef6fe] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[20px] border border-[#cceafe] bg-white shadow-[0_18px_48px_rgba(0,30,86,0.09)] sm:rounded-[26px]">
          {/* Clinic Identity & Contact Header */}
          <div className="flex flex-col gap-5 border-b border-[#e2effa] bg-white px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-9 sm:py-7">
            <div className="flex items-center">
              <Image
                src="/images/brand/logo.webp"
                alt="Realdense Hair Restoration Clinic"
                width={176}
                height={50}
                className="h-[40px] w-auto object-contain sm:h-[46px]"
              />
            </div>

            <div className="text-left text-[13px] leading-relaxed text-slate-600 sm:text-right sm:text-[13.5px]">
              <p className="text-[14.5px] font-bold tracking-tight text-[#001e56] sm:text-[15px]">
                Realdense Hair Restoration Clinic
              </p>
              <p>123 Wellness Street, Bandra West, Mumbai - 400050</p>
              <p className="mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5 sm:justify-end">
                <a
                  href="mailto:info@realdenseclinic.com"
                  className="font-medium text-[#001e56] underline decoration-[#0cb0f2]/50 underline-offset-2 transition-colors hover:text-[#0369a1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2] focus-visible:rounded-xs"
                >
                  info@realdenseclinic.com
                </a>
                <a
                  href="tel:+919876543210"
                  className="font-medium text-[#001e56] transition-colors hover:text-[#0369a1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2] focus-visible:rounded-xs"
                >
                  +91 98765 43210
                </a>
              </p>
            </div>
          </div>

          {/* Form Title Banner */}
          <div className="border-b border-[#e2effa] bg-[#f8fbff] px-5 py-5 sm:px-9 sm:py-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0369a1]">
              PATIENT INQUIRY
            </p>
            <h2
              id="home-inquiry-heading"
              className="mt-1 text-[26px] font-extrabold tracking-tight text-[#001e56] sm:text-[32px]"
            >
              Inquiry Form
            </h2>
            <p className="mt-1 text-[14px] font-normal text-slate-600 sm:text-[15px]">
              We will get in touch with you shortly.
            </p>
          </div>

          {submitted ? (
            <div className="flex flex-col items-center px-5 py-12 text-center sm:px-9 sm:py-14">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="text-[20px] font-bold text-[#001e56] sm:text-[22px]">
                Inquiry Submitted Successfully
              </h3>
              <p className="mt-2 max-w-md text-[14px] leading-relaxed text-slate-600 sm:text-[15px]">
                Thank you,{" "}
                <span className="font-semibold text-[#001e56]">
                  {combinedName}
                </span>
                . Our clinic team will contact you shortly on{" "}
                <span className="font-semibold text-[#001e56]">
                  {countryCode} {phone}
                </span>
                .
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 min-h-[44px] cursor-pointer rounded-xl border border-[#0196e3] bg-[#e9f4fd] px-6 py-2.5 text-[14px] font-semibold text-[#001e56] transition-colors hover:bg-[#dcf1fd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2] focus-visible:ring-offset-2"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="space-y-6 px-5 py-6 sm:px-9 sm:py-8">
                {/* Your Name (First Name + Last Name) */}
                <div>
                  <span className="block text-[14.5px] font-semibold text-[#001e56]">
                    Your Name <span className="text-[#0369a1]">*</span>
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                    <div className="min-w-0">
                      <input
                        id="inquiry-first-name"
                        name="firstName"
                        type="text"
                        autoComplete="given-name"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="First name"
                        className="min-h-[46px] w-full rounded-xl border border-[#c7d9ec] bg-white px-3.5 py-2.5 text-[14.5px] text-[#001e56] placeholder:text-slate-400 transition-colors focus:border-[#0196e3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]/40"
                      />
                      <label
                        htmlFor="inquiry-first-name"
                        className="mt-1.5 block text-[12px] font-medium text-slate-600"
                      >
                        First Name
                      </label>
                    </div>

                    <div className="min-w-0">
                      <input
                        id="inquiry-last-name"
                        name="lastName"
                        type="text"
                        autoComplete="family-name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Last name"
                        className="min-h-[46px] w-full rounded-xl border border-[#c7d9ec] bg-white px-3.5 py-2.5 text-[14.5px] text-[#001e56] placeholder:text-slate-400 transition-colors focus:border-[#0196e3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]/40"
                      />
                      <label
                        htmlFor="inquiry-last-name"
                        className="mt-1.5 block text-[12px] font-medium text-slate-600"
                      >
                        Last Name
                      </label>
                    </div>
                  </div>
                </div>

                {/* Phone Number & Email Address */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
                  <div className="min-w-0">
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-[14.5px] font-semibold text-[#001e56]"
                    >
                      Phone Number <span className="text-[#0369a1]">*</span>
                    </label>
                    <div className="mt-2 flex min-h-[46px] w-full overflow-hidden rounded-xl border border-[#c7d9ec] bg-white transition-colors focus-within:border-[#0196e3] focus-within:ring-2 focus-within:ring-[#0cb0f2]/40">
                      <div className="relative flex shrink-0 items-center border-r border-[#e2effa] bg-[#f8fbff]">
                        <select
                          aria-label="Country code"
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                          className="h-full min-h-[44px] cursor-pointer appearance-none bg-transparent pl-3 pr-7 text-[13.5px] font-semibold text-[#001e56] focus:outline-none"
                        >
                          {COUNTRY_CODES.map((code) => (
                            <option key={code} value={code}>
                              {code}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-slate-500"
                          aria-hidden="true"
                        />
                      </div>

                      <input
                        id="inquiry-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(000) 000-0000"
                        className="min-w-0 flex-1 bg-transparent px-3.5 py-2.5 text-[14.5px] text-[#001e56] placeholder:text-slate-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="inquiry-email"
                      className="block text-[14.5px] font-semibold text-[#001e56]"
                    >
                      Your E-mail Address
                    </label>
                    <input
                      id="inquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ex: myname@example.com"
                      className="mt-2 min-h-[46px] w-full rounded-xl border border-[#c7d9ec] bg-white px-3.5 py-2.5 text-[14.5px] text-[#001e56] placeholder:text-slate-400 transition-colors focus:border-[#0196e3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]/40"
                    />
                    <p className="mt-1.5 text-[12px] font-medium text-slate-600">
                      example@example.com
                    </p>
                  </div>
                </div>

                {/* Leave Your Message */}
                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-[14.5px] font-semibold text-[#001e56]"
                  >
                    Leave Your Message
                  </label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your questions, preferred hair transplant procedure, or convenient time for a call..."
                    className="mt-2 min-h-[132px] w-full resize-y rounded-xl border border-[#c7d9ec] bg-white p-3.5 text-[14.5px] leading-relaxed text-[#001e56] placeholder:text-slate-400 transition-colors focus:border-[#0196e3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]/40"
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] font-medium text-red-800"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                      aria-hidden="true"
                    />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <p className="flex items-center gap-2 text-[12.5px] text-slate-600">
                  <Lock
                    className="h-3.5 w-3.5 shrink-0 text-[#0369a1]"
                    aria-hidden="true"
                  />
                  <span>
                    Your details are confidential and used only by Realdense
                    Clinic to respond to your inquiry.
                  </span>
                </p>
              </div>

              {/* Card Submit Footer Bar */}
              <div className="flex justify-center border-t border-[#e2effa] bg-[#f8fbff] px-5 py-5 sm:px-9 sm:py-6">
                <button
                  type="submit"
                  disabled={loading}
                  className="min-h-[48px] w-full cursor-pointer rounded-xl bg-[#001e56] px-12 py-3 text-[15px] font-bold text-white shadow-[0_8px_22px_rgba(0,30,86,0.22)] transition-all hover:bg-[#0c246c] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto sm:min-w-[200px]"
                >
                  {loading ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
