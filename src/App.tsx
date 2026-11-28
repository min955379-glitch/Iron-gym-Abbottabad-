import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndGallery } from './components/AboutAndGallery';
import { ProgramsSection } from './components/ProgramsSection';
import { ScheduleAndLocation } from './components/ScheduleAndLocation';
import { MembershipSection } from './components/MembershipSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { ScrollProgressBar, useLiteMode } from './components/LiteEffects';
import { IRON_GYM_INITIAL_REVIEWS } from './data/ironGymData';
import { computeRatingSummary } from './utils/ironGymLogic';

const VERIFIED_SUMMARY = computeRatingSummary(IRON_GYM_INITIAL_REVIEWS);

export default function App() {
  useLiteMode();

  return (
    <div className="min-h-screen flex flex-col bg-[#0D0E12] text-[#F4F4F5]">
      <ScrollProgressBar />

      <Navbar />

      <main className="flex-1">
        <HeroSection
          averageRating={VERIFIED_SUMMARY.averageRating}
          totalReviews={VERIFIED_SUMMARY.totalReviews}
        />

        <AboutAndGallery />

        <ProgramsSection />

        <ScheduleAndLocation />

        <MembershipSection />

        <ReviewsSection
          reviews={IRON_GYM_INITIAL_REVIEWS}
          averageRating={VERIFIED_SUMMARY.averageRating}
          totalReviews={VERIFIED_SUMMARY.totalReviews}
        />

        <FAQSection />

        <ContactSection />
      </main>

      <Footer />
      <ScrollToTopButton heroSectionId="hero" />
    </div>
  );
}
