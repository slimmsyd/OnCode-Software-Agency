"use client";

import HomeNavigation from "./HomeNavigation";
import Hero from "./Hero";
import HeroProofBand from "./HeroProofBand";
import AuditSection from "./AuditSection";
import ServicesSection from "./ServicesSection";
import CreatorDistributionSection from "./creator-distribution/CreatorDistributionSection";
import WorkSection from "./WorkSection";
import CaseStudy from "./CaseStudy";
import Process from "./Process";
import Founder from "./Founder";
import SubstackSection from "./SubstackSection";
import FaqSection from "./FaqSection";
import BookingSection from "./BookingSection";
import RedesignFooter from "./RedesignFooter";
import StickyAuditBar from "./StickyAuditBar";
import IntroGate from "./IntroGate";

import Testimonials from "../Testimonials";
import NewsletterPopup from "../newsletter/NewsletterPopup";

/** Tint Labs sits too close to Creator Distribution and reads as the same offer. */
const SHOW_CASE_STUDY = false;

// OnCode homepage redesign: diagnostic-first assembly.
export default function RedesignHome() {
  return (
    <div className="relative bg-white pb-20">
      <IntroGate />
      <HomeNavigation variant="home" />
      <Hero />
      <HeroProofBand />
      <WorkSection />
      <AuditSection />
      <ServicesSection />
      <CreatorDistributionSection />
      {SHOW_CASE_STUDY && <CaseStudy />}
      <Process />
      <Founder />
      <SubstackSection />
      <FaqSection />
      <BookingSection />
      <Testimonials />
      <RedesignFooter />
      <StickyAuditBar />
      <NewsletterPopup
        enabled={process.env.NEXT_PUBLIC_NEWSLETTER_POPUP !== "off"}
      />
    </div>
  );
}
