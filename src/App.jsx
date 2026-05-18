import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustStats from "./components/TrustStats";
import SocialConversion from "./components/SocialConversion";
import ExperienceSection from "./components/ExperienceSection";
import MenuExperience from "./components/MenuExperience";
import ReservationForm from "./components/ReservationForm";
import PrivateDining from "./components/PrivateDining";
import OutdoorSeating from "./components/OutdoorSeating";
import PeakHours from "./components/PeakHours";
import FamilyAccessibility from "./components/FamilyAccessibility";
import Reviews from "./components/Reviews";
import LocationContact from "./components/LocationContact";
import FinalCTA from "./components/FinalCTA";
import { business } from "./data/businessData";

function Footer() {
  return (
    <footer className="bg-charcoal border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <img
          src="/images/logo-header.png"
          alt="La Signature du Parc"
          className="h-12 md:h-14 w-auto mx-auto mb-4"
        />
        <p className="font-heading text-lg font-bold text-white/80 mb-2">
          {business.name}
        </p>
        <p className="text-sm text-white/40 mb-1">
          {business.location.address}
        </p>
        <p className="text-sm text-white/40 mb-4">
          {business.hours.schedule} ·{" "}
          <a
            href={business.contact.phoneLink}
            className="text-gold-deep hover:text-gold transition-colors"
          >
            {business.contact.phone}
          </a>
        </p>
        <div className="flex justify-center gap-4 mb-6">
          <a
            href={business.contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 hover:text-gold-deep transition-colors text-sm"
          >
            Instagram
          </a>
          <a
            href={business.contact.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 hover:text-gold-deep transition-colors text-sm"
          >
            Google Maps
          </a>
        </div>
        <p className="text-[11px] text-white/20">
          This is a demo website. © {new Date().getFullYear()} {business.name}.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <Hero />
        <TrustStats />
        <SocialConversion />
        <ExperienceSection />
        <MenuExperience />
        <ReservationForm />
        <PrivateDining />
        <OutdoorSeating />
        <PeakHours />
        <FamilyAccessibility />
        <Reviews />
        <LocationContact />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
