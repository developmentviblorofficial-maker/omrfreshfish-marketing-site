import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import DiscoverSection from "./components/DiscoverSection";
import SeafoodCollectionSection from "./components/SeafoodCollectionSection";
import WhyChooseSection from "./components/WhyChooseSection";
import FreshnessSection from "./components/FreshnessSection";
import OfferBanner from "./components/OfferBanner";
import AppMockupSection from "./components/AppMockupSection";
import FaqSection from "./components/FaqSection";
import TestimonialsSection from "./components/TestimonialsSection";
import CtaBanner from "./components/CtaBanner";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";
import ClickSpark from "./components/ClickSpark";

export default function Home() {
  return (
    <ClickSpark
      sparkColor={["#087443", "#ffb703", "#0d9456"]}
      shape="streak"
      sparkCount={10}
      sparkSize={14}
      sparkRadius={34}
      duration={600}
      className="min-h-screen"
      style={{ height: "auto" }}
    >
    <div className="min-h-screen w-full bg-white">
      <Navbar />
      <main>
        <Reveal><HeroSection /></Reveal>
        <Reveal><DiscoverSection /></Reveal>
        <Reveal><SeafoodCollectionSection /></Reveal>
        <Reveal><WhyChooseSection /></Reveal>
        <Reveal><FreshnessSection /></Reveal>
        <Reveal><OfferBanner /></Reveal>
        <Reveal><AppMockupSection /></Reveal>
        <Reveal><FaqSection /></Reveal>
        <Reveal><TestimonialsSection /></Reveal>
        <Reveal><CtaBanner /></Reveal>
      </main>
      <Footer />
    </div>
    </ClickSpark>
  );
}
