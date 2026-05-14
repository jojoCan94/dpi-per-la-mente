import FontSwitcher from "./components/FontSwitcher";
import Navbar from "./components/Navbar";
import AboutSection from "./sections/AboutSection";
import AudienceSection from "./sections/AudienceSection";
import CTASection from "./sections/CTASection";
import Footer from "./sections/Footer";
import HeroSection from "./sections/HeroSection";
import PillarsSection from "./sections/PillarsSection";
import WhySection from "./sections/WhySection";


function App() {
  return (
    <main className="min-h-screen bg-[#f7f8fb] text-[#111827]">
      <Navbar />

      <HeroSection />
      <AboutSection />
      <WhySection />
      <PillarsSection />
      <AudienceSection />
      <CTASection />
      <Footer />

      <FontSwitcher />
    </main>
  );
}

export default App;