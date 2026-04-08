import About from "@/components/About";
import Contact from "@/components/Contact";
import CTA from "@/components/CTA";
import FeaturedPlots from "@/components/FeaturedPlots";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(255,107,0,0.12),transparent_24%),radial-gradient(circle_at_80%_18%,rgba(255,107,0,0.08),transparent_16%),linear-gradient(180deg,#ffffff_0%,#ffffff_55%,#fafafa_100%)]" />
      <Navbar />
      <Hero />
      <FeaturedPlots />
      <Services />
      <WhyChooseUs />
      <About />
      <CTA />
      <Contact />
      <Footer />
    </main>
  );
}
