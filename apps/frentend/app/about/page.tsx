import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AboutHero from "@/components/About_pages/AboutHero";
import AboutStorySection from "@/components/About_pages/AboutStorySection";
import AboutStandardsSection from "@/components/About_pages/AboutStandardsSection";
import OurPromise from "@/components/Home_pages/OurPromise";
import AboutClinicAdvantage from "@/components/About_pages/AboutClinicAdvantage";
import PatientReviews from "@/components/Home_pages/PatientReviews";
import GetInTouch from "@/components/Services_pages/GetinTouch";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Realdense Clinic | Hair Restoration Centre in Mumbai",
  description:
    "Learn about Realdense Hair Restoration Centre in Bandra West, Mumbai: our surgeon-led protocols, donor preservation standards, multidisciplinary care team, and transparent process.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1 w-full overflow-x-hidden">
        <AboutHero />
        <AboutStorySection />
        <AboutStandardsSection />
        <OurPromise />
        <AboutClinicAdvantage />
        <PatientReviews />
        <div id="consultation-form">
          <GetInTouch />
        </div>
      </main>
      <Footer hideCta />
    </div>
  );
}
