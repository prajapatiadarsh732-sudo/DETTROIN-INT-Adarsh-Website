import ScrollToTop from "./components/common/ScrollToTop";
import TopBar from "./components/layout/TopBar";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import AdmissionEnquiry from "./components/sections/AdmissionEnquiry";
import About from "./components/sections/About";
import Academics from "./components/sections/Academics";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Facilities from "./components/sections/Facilities";
import CoreValues from "./components/sections/CoreValues";
import Testimonials from "./components/sections/Testimonials";
import Gallery from "./components/sections/Gallery";
import FAQ from "./components/sections/FAQ";
import Contact from "./components/sections/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-cream-50">
      <TopBar />
      <Navbar />

      <main>
        <Hero />
        <AdmissionEnquiry />
        <About />
        <Academics />
        <WhyChooseUs />
        <Facilities />
        <CoreValues />
        <Testimonials />
        <Gallery />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
