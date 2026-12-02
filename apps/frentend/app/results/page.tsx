import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ResultsHero from "@/components/Results_pages/ResultsHero";
import ResultsGallerySection from "@/components/Results_pages/ResultsGallerySection";
import GrowthTimelineSection from "@/components/Results_pages/GrowthTimelineSection";
import ResultsByTechniqueSection from "@/components/Results_pages/ResultsByTechniqueSection";
import PatientReviews from "@/components/Home_pages/PatientReviews";
import GetInTouch from "@/components/Services_pages/GetinTouch";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Patient Results & Transformations | Realdense Hair Transplant Clinic",
  description:
    "Explore real before-and-after hair transplant transformations at Realdense Clinic across FUE, DHI, Sapphire FUE, crown restoration, and hairline reconstruction.",
};

export default function ResultsPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1 w-full overflow-x-hidden">
        <ResultsHero />
        <ResultsGallerySection />
        <GrowthTimelineSection />
        <ResultsByTechniqueSection />
        <PatientReviews hideViewAll />
        <div id="consultation-form">
          <GetInTouch />
        </div>
      </main>
      <Footer hideCta />
    </div>
  );
}
