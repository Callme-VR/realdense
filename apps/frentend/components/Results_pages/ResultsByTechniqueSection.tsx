import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface TechniqueOutcome {
  id: string;
  name: string;
  bestFor: string;
  visibleGrowth: string;
  recoveryWindow: string;
  outcomeNote: string;
  href: string;
}

const techniqueOutcomes: TechniqueOutcome[] = [
  {
    id: "fue",
    name: "FUE Hair Transplant",
    bestFor: "Receding hairlines, temples, and balanced coverage without a linear scar",
    visibleGrowth: "3 to 4 months",
    recoveryWindow: "3 to 5 days",
    outcomeNote: "Tiny dot marks heal discreetly in the donor zone.",
    href: "/services/fue",
  },
  {
    id: "qht",
    name: "Realdense (QHT) / DHI",
    bestFor: "High-density frontal framing and exact hair angle control",
    visibleGrowth: "3 to 6 months",
    recoveryWindow: "2 to 4 days",
    outcomeNote: "Direct implanter placement minimizes out-of-body graft time.",
    href: "/services/qht",
  },
  {
    id: "fut",
    name: "FUT Strip Method",
    bestFor: "Advanced baldness needing high graft counts in one session",
    visibleGrowth: "3 to 4 months (12 to 18m full)",
    recoveryWindow: "10 to 14 days (suture healing)",
    outcomeNote: "Delivers high graft yield from the central permanent donor strip.",
    href: "/services/fut",
  },
  {
    id: "crown",
    name: "Crown Hair Transplant",
    bestFor: "Vertex thinning requiring natural spiral swirl alignment",
    visibleGrowth: "3 to 6 months",
    recoveryWindow: "3 to 5 days",
    outcomeNote: "Directional whorl mapping blends transplanted and native hair.",
    href: "/services/crown_hair",
  },
  {
    id: "custom-hairline",
    name: "Custom Hairline Transplant",
    bestFor: "Age-appropriate frontal contour and temple restoration",
    visibleGrowth: "3 to 6 months",
    recoveryWindow: "3 to 5 days",
    outcomeNote: "Single-hair grafts form a soft, undetectable leading edge.",
    href: "/services/customhair",
  },
  {
    id: "repair",
    name: "Hair Transplant Repair",
    bestFor: "Correcting pluggy hairlines, low density, or visible donor scars",
    visibleGrowth: "4 to 6 months",
    recoveryWindow: "3 to 7 days",
    outcomeNote: "Rebuilds natural symmetry and softens harsh prior work.",
    href: "/services/hairrepair",
  },
];

export default function ResultsByTechniqueSection() {
  return (
    <section className="w-full bg-white py-14 sm:py-20 lg:py-24 overflow-hidden border-b border-[#e8f2fb]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.22em] text-[#0066b3] mb-2.5 block">
              OUTCOMES BY PROCEDURE
            </span>
            <h2 className="text-[26px] sm:text-[36px] lg:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.16] text-[#001e56]">
              Expected Timelines Across{" "}
              <span className="text-[#0066b3]">Every Technique</span>
            </h2>
            <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#475569]">
              Review typical recovery windows, growth onset, and clinical goals
              across the core procedures offered at Realdense Clinic.
            </p>
          </div>

          <Link
            href="/treatment-cost"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-xl bg-[#001e56] text-white font-semibold text-[14px] hover:bg-[#0c246c] transition-colors shrink-0 self-start lg:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56] focus-visible:ring-offset-2"
          >
            <span>Compare Treatment Costs</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Responsive Table on Desktop/Tablet, Stacked Cards on Mobile */}
        <div className="hidden md:block rounded-[24px] border border-[#d5eaf7] overflow-hidden shadow-[0_8px_28px_rgba(3,30,80,0.05)]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#ebf5fd] border-b border-[#d5eaf7] text-[13px] font-bold text-[#001e56]">
                <th className="py-4 px-5">Procedure</th>
                <th className="py-4 px-5">Best Suited For</th>
                <th className="py-4 px-5">Recovery</th>
                <th className="py-4 px-5">Visible Growth</th>
                <th className="py-4 px-5 text-right">Guide</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e8f2fb] text-[14px]">
              {techniqueOutcomes.map((row) => (
                <tr key={row.id} className="hover:bg-[#f6fbff] transition-colors">
                  <td className="py-4.5 px-5 align-top">
                    <div className="font-bold text-[#001e56]">{row.name}</div>
                    <div className="text-[12.5px] text-[#475569] mt-0.5">
                      {row.outcomeNote}
                    </div>
                  </td>
                  <td className="py-4.5 px-5 text-[#334155] align-top max-w-[280px]">
                    {row.bestFor}
                  </td>
                  <td className="py-4.5 px-5 font-semibold text-[#001e56] align-top whitespace-nowrap">
                    {row.recoveryWindow}
                  </td>
                  <td className="py-4.5 px-5 font-semibold text-[#0066b3] align-top whitespace-nowrap">
                    {row.visibleGrowth}
                  </td>
                  <td className="py-4.5 px-5 text-right align-top">
                    <Link
                      href={row.href}
                      className="inline-flex items-center gap-1 min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#edf7fe] text-[#001e56] font-bold text-[13px] hover:bg-[#001e56] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e56]"
                    >
                      <span>View</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="grid grid-cols-1 gap-4 md:hidden">
          {techniqueOutcomes.map((row) => (
            <div
              key={row.id}
              className="rounded-[20px] bg-[#f8fbff] border border-[#dcebf7] p-5 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-[17px] font-bold text-[#001e56]">
                  {row.name}
                </h3>
                <Link
                  href={row.href}
                  className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1 rounded-lg bg-[#001e56] text-white text-[12px] font-bold shrink-0"
                >
                  <span>View</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
              <p className="text-[13.5px] text-[#475569] leading-relaxed">
                {row.bestFor}
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#e0eff8] text-[12.5px]">
                <div>
                  <span className="text-[#475569] block">Recovery</span>
                  <span className="font-bold text-[#001e56]">
                    {row.recoveryWindow}
                  </span>
                </div>
                <div>
                  <span className="text-[#475569] block">Visible Growth</span>
                  <span className="font-bold text-[#0066b3]">
                    {row.visibleGrowth}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
