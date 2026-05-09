import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Doctors from "./components/Doctors";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import Timings from "./components/Timings";
import Contact from "./components/Contact";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-clinic-black">
      <Navbar />
      <Hero />
      <About />
      <Doctors />
      <Services />
      <WhyUs />
      <Timings />
      <Contact />
      <Testimonials />
      <FAQ />
      <Footer />
    </div>
  );
}
