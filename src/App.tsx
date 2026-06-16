import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustBadges } from './components/TrustBadges';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Reviews } from './components/Reviews';
import { FAQ } from './components/FAQ';
import { BookingForm } from './components/BookingForm';
import { LocationContact } from './components/LocationContact';
import { Footer } from './components/Footer';

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Header />
      <main id="main-content">
        <HeroSection />
        <TrustBadges />
        <ServicesSection />
        <WhyChooseUs />
        <Reviews />
        <FAQ />
        <BookingForm />
        <LocationContact />
      </main>
      <Footer />
    </>
  );
}

export default App;
