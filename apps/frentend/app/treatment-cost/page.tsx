import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import TreatmentCostHero from "@/components/Treatment_cost/TreatmentCostHero";
import CostEstimatorSection from "@/components/Treatment_cost/CostEstimatorSection";
import ProcedurePackagesSection from "@/components/Treatment_cost/ProcedurePackagesSection";
import CostFactorsSection from "@/components/Treatment_cost/CostFactorsSection";
import CostInclusionsSection from "@/components/Treatment_cost/CostInclusionsSection";
import CostFaqSection from "@/components/Treatment_cost/CostFaqSection";
import PatientReviews from "@/components/Home_pages/PatientReviews";
import GetInTouch from "@/components/Services_pages/GetinTouch";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Hair Transplant Treatment Cost in India | Realdense Clinic",
  description:
    "Explore transparent hair transplant treatment planning at Realdense Clinic: personalised graft assessment, procedure packages, interactive estimator, and key planning factors.",
};

export default function TreatmentCostPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1 w-full overflow-x-hidden">
        <TreatmentCostHero />
        <CostEstimatorSection />
        <ProcedurePackagesSection />
        <CostFactorsSection />
        <CostInclusionsSection />
        <CostFaqSection />
        <PatientReviews />
        <div id="consultation-form">
          <GetInTouch />
        </div>
      </main>
      <Footer hideCta />
    </div>
  );
}
