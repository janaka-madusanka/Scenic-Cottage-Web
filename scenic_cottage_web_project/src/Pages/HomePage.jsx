
import HeroSection from "../HomePageSections/HeroSection";
import RoomCarousel from "../HomePageSections/RoomCarousel";
import PlacesYouCantMiss from "../HomePageSections/PlacesYouCantMiss";
import CoveredSection from "../HomePageSections/CoveredSection";
import AboutSection from "../HomePageSections/AboutSection";
import NewsletterSignup from "../HomePageSections/NewsletterSignup";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <RoomCarousel />
      <PlacesYouCantMiss />
      <CoveredSection />
      <AboutSection />
      <NewsletterSignup />
      <Footer />

    </div>
  );
}
