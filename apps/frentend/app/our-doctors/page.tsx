import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Stethoscope } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookConsultationButton from "@/components/BookConsultationButton";

export const metadata: Metadata = {
  title: "Our Doctors - Coming Soon | Realdense Hair Restoration Clinic",
  description:
    "Meet our hair restoration specialists at Realdense Clinic. Our doctors directory page is coming soon.",
};

export default function OurDoctorsPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col overflow-x-hidden">
      <Navbar />

      <main className="flex-1 flex items-center justify-center bg-[#eef6fe] pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <section
          aria-labelledby="our-doctors-heading"
          className="w-full max-w-3xl rounded-[24px] sm:rounded-[30px] border border-[#cceafe] bg-white px-6 py-12 text-center shadow-[0_18px_48px_rgba(0,30,86,0.08)] sm:px-12 sm:py-16"
        >
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#cceafe] bg-[#e9f4fd] text-[#001e56]">
            <Stethoscope className="h-6 w-6 text-[#0369a1]" aria-hidden="true" />
          </div>

          <p className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.22em] text-[#0369a1]">
            OUR DOCTORS
          </p>

          <h1
            id="our-doctors-heading"
            className="mt-2.5 text-[28px] xs:text-[32px] font-extrabold leading-[1.15] tracking-tight sm:text-[42px] lg:text-[48px]"
          >
            <span className="text-[#001e56]">Our Doctors Page </span>
            <span className="text-[#0cb0f2]">Coming Soon</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-[14.5px] font-normal leading-relaxed text-slate-600 sm:text-[16px]">
            We are preparing detailed profiles of our hair restoration doctors
            and clinical team. In the meantime, you can submit an inquiry to
            speak directly with our medical coordinators.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
            <BookConsultationButton
              href="/#inquiry"
              className="w-full justify-center rounded-xl sm:w-auto"
            />

            <Link
              href="/"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#cceafe] bg-[#f8fbff] px-6 py-3 text-[14.5px] font-semibold text-[#001e56] transition-colors hover:bg-[#e9f4fd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2] sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer hideCta />
    </div>
  );
}
