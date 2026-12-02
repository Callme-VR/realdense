import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, ArrowRight } from "lucide-react";

export default function AboutStorySection() {
  return (
    <section className="w-full bg-white py-14 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Clinic Story & Philosophy */}
          <div className="lg:col-span-6">
            <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.22em] text-[#0066b3] mb-2.5 block">
              WHO WE ARE
            </span>

            <h2 className="text-[26px] sm:text-[36px] lg:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.16] text-[#001e56]">
              Focused on Natural Density and{" "}
              <span className="text-[#0066b3]">Long-Term Donor Health</span>
            </h2>

            <div className="mt-5 space-y-4 text-[14.5px] sm:text-[15.5px] lg:text-[16px] leading-[1.7] text-[#475569]">
              <p>
                Hair loss affects confidence differently for every patient. At
                Realdense, treatment never starts with a preset package: every
                case begins with a clinical evaluation of your scalp health,
                donor density, hair caliber, and long-term progression pattern.
              </p>
              <p>
                Whether you are considering FUE, FUT, Realdense (QHT),
                unshaven restoration, or corrective repair after a previous
                surgery, our team designs hairlines that match your age and
                facial proportions rather than aggressive, unnatural lines.
              </p>
              <p>
                From pre-operative graft mapping to scheduled recovery
                check-ins over 12 to 18 months, every step is documented and
                priced transparently before you commit to surgery.
              </p>
            </div>

            {/* Navigation Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/treatment-cost"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-xl bg-[#001e56] text-white font-semibold text-[14px] hover:bg-[#0c246c] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] focus-visible:ring-offset-2"
              >
                <span>View Treatment Cost</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href="#clinical-standards"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 rounded-xl bg-[#edf7fe] text-[#001e56] border border-[#cdebfd] font-semibold text-[14px] hover:border-[#0066b3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56]"
              >
                Our Clinical Standards
              </a>
            </div>
          </div>

          {/* Right Column: Clinic Procedure Visuals + Location Card */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative aspect-[4/4.2] rounded-[22px] overflow-hidden border border-[#dcebf7] shadow-[0_10px_30px_rgba(3,30,80,0.08)] bg-slate-50">
                <Image
                  src="/images/process/dentist-procedure.webp"
                  alt="Realdense surgical hair restoration procedure"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                  className="object-cover object-center"
                />
              </div>
              <div className="relative aspect-[4/4.2] rounded-[22px] overflow-hidden border border-[#dcebf7] shadow-[0_10px_30px_rgba(3,30,80,0.08)] bg-slate-50">
                <Image
                  src="/Fut_page_images/fut-procedure-marking.webp"
                  alt="Pre-operative hairline marking and graft planning"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                  className="object-cover object-center"
                />
              </div>
            </div>

            {/* Verified Clinic Location & Hours Strip */}
            <div className="rounded-[20px] bg-[#f4fafe] border border-[#d5eaf7] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#001e56] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[14.5px] font-bold text-[#001e56]">
                    Mumbai Clinic Centre
                  </h3>
                  <p className="text-[13px] text-[#475569] leading-snug mt-0.5">
                    123 Wellness Street, Bandra West, Mumbai 400050, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:border-l sm:border-[#d5eaf7] sm:pl-4 shrink-0">
                <span className="w-10 h-10 rounded-xl bg-white border border-[#cdebfd] text-[#0066b3] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[14.5px] font-bold text-[#001e56]">
                    Consultation Hours
                  </h3>
                  <p className="text-[13px] text-[#475569] leading-snug mt-0.5">
                    Mon to Sat, 9:00 AM to 7:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
