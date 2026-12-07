"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Lock,
  MapPin,
  User,
  X,
} from "lucide-react";
import { submitLead } from "@/lib/leadsApi";

const SESSION_STORAGE_KEY = "realdense_home_welcome_popup_seen";
const COUNTRY_CODES = ["+91", "+1", "+44", "+971", "+61", "+65"];

/**
 * Home-page-only welcome consultation modal that slides in from top to bottom
 * once per browser session after the landing page has loaded.
 */
export default function WelcomePopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(SESSION_STORAGE_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (alreadySeen) return;

    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(SESSION_STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
      setIsOpen(true);
    }, 900);

    return () => window.clearTimeout(timer);
  }, []);

  const handleClose = () => {
    try {
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        try {
          window.sessionStorage.setItem(SESSION_STORAGE_KEY, "1");
        } catch {
          // Ignore storage errors in restricted browsing modes
        }
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < 2) {
      setErrorMsg("Please enter your full name (at least 2 characters).");
      return;
    }

    if (phone.trim().length < 6) {
      setErrorMsg("Please enter a valid phone number (at least 6 digits).");
      return;
    }

    setLoading(true);
    try {
      await submitLead({
        fullName,
        countryCode,
        phone,
        city,
        sourcePage: "/ (Welcome Popup)",
      });
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to send your request right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto p-4 pt-6 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-popup-title"
        >
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={handleClose}
            aria-hidden="true"
            className="fixed inset-0 bg-[#001e56]/45 backdrop-blur-[2px]"
          />

          {/* Modal Card with Top-to-Bottom Entrance */}
          <motion.div
            initial={{ opacity: 0, y: -48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -32, scale: 0.98 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 my-auto w-full max-w-[460px] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[22px] border border-[#cceafe] bg-white shadow-[0_24px_60px_rgba(0,30,86,0.28)] sm:rounded-[26px]"
          >
            {/* Top Clinic Header & Close Button */}
            <div className="flex items-center justify-between gap-3 border-b border-[#e2effa] bg-[#f8fbff] px-5 py-4 sm:px-6">
              <Image
                src="/images/brand/logo.webp"
                alt="Realdense Hair Restoration Clinic"
                width={136}
                height={38}
                className="h-[32px] w-auto object-contain sm:h-[36px]"
              />

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close welcome popup"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#d6ecfb] bg-white text-[#001e56] transition-colors hover:bg-[#e9f4fd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="px-5 py-5 sm:px-7 sm:py-6">
              {submitted ? (
                <div className="flex flex-col items-center py-5 text-center">
                  <div className="mb-3 flex h-13 w-13 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h2
                    id="welcome-popup-title"
                    className="text-[20px] font-extrabold tracking-tight text-[#001e56]"
                  >
                    Consultation Requested
                  </h2>
                  <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-slate-600">
                    Thank you,{" "}
                    <span className="font-semibold text-[#001e56]">
                      {fullName.trim()}
                    </span>
                    . Our clinic coordinator will call you shortly on{" "}
                    <span className="font-semibold text-[#001e56]">
                      {countryCode} {phone.trim()}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 min-h-[44px] cursor-pointer rounded-xl bg-[#001e56] px-8 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-[#0c246c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2] focus-visible:ring-offset-2"
                  >
                    Back to Website
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-center">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0369a1]">
                      FREE CONSULTATION
                    </p>
                    <h2
                      id="welcome-popup-title"
                      className="mt-1 text-[21px] font-extrabold leading-tight tracking-tight text-[#001e56] sm:text-[24px]"
                    >
                      Plan Your Hair Restoration
                    </h2>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600 sm:text-[14px]">
                      Share your details for a callback from our Realdense medical team.
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-5 space-y-3"
                  >
                    {/* Full Name */}
                    <div className="relative flex items-center">
                      <div className="pointer-events-none absolute left-3.5 text-[#94A3B8]">
                        <User className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <input
                        type="text"
                        required
                        aria-label="Full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Full name*"
                        className="min-h-[44px] w-full rounded-xl border border-[#c7d9ec] bg-white pl-10 pr-3.5 text-[14px] text-[#001e56] placeholder:text-slate-400 transition-colors focus:border-[#0196e3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]/40"
                      />
                    </div>

                    {/* Country Code + Phone */}
                    <div className="flex min-h-[44px] w-full overflow-hidden rounded-xl border border-[#c7d9ec] bg-white transition-colors focus-within:border-[#0196e3] focus-within:ring-2 focus-within:ring-[#0cb0f2]/40">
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
                        type="tel"
                        inputMode="tel"
                        required
                        aria-label="Phone number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone number*"
                        className="min-w-0 flex-1 bg-transparent px-3.5 text-[14px] text-[#001e56] placeholder:text-slate-400 focus:outline-none"
                      />
                    </div>

                    {/* City (Optional) */}
                    <div className="relative flex items-center">
                      <div className="pointer-events-none absolute left-3.5 text-[#94A3B8]">
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <input
                        type="text"
                        aria-label="City or location (optional)"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City / Location (Optional)"
                        className="min-h-[44px] w-full rounded-xl border border-[#c7d9ec] bg-white pl-10 pr-3.5 text-[14px] text-[#001e56] placeholder:text-slate-400 transition-colors focus:border-[#0196e3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]/40"
                      />
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12.5px] font-medium text-red-800"
                      >
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                          aria-hidden="true"
                        />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="min-h-[46px] w-full cursor-pointer rounded-xl bg-[#001e56] px-6 py-2.5 text-[14.5px] font-bold text-white shadow-[0_8px_22px_rgba(0,30,86,0.22)] transition-all hover:bg-[#0c246c] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      {loading ? "Submitting..." : "Request a Callback"}
                    </button>

                    <div className="flex flex-col items-center gap-2 pt-1 text-center">
                      <p className="flex items-center justify-center gap-1.5 text-[11.5px] text-slate-600">
                        <Lock
                          className="h-3 w-3 shrink-0 text-[#0369a1]"
                          aria-hidden="true"
                        />
                        <span>100% confidential clinic consultation</span>
                      </p>

                      <button
                        type="button"
                        onClick={handleClose}
                        className="min-h-[36px] cursor-pointer px-2 text-[12.5px] font-semibold text-slate-600 underline-offset-2 hover:text-[#001e56] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]"
                      >
                        No thanks, continue browsing
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
