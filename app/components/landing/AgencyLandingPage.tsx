import Navbar from "./Navbar";
import Hero from "./Hero";
import Testimonials from "./Testimonials";
import Services from "./Services";
import Process from "./Process";
import CaseStudies from "./CaseStudies";
import Team from "./Team";
import Contact from "./Contact";
import Footer from "./Footer";

export default function AgencyLandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Testimonials />
        <Services />
        <Process />
        <CaseStudies />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
