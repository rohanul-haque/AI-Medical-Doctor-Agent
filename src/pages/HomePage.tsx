import About from "@/components/About";
import CallToAction from "@/components/CallToAction";
import Doctors from "@/components/Doctors";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Testimonial from "@/components/Testimonial";

const HomePage = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Doctors />
      <HowItWorks />
      <Testimonial />
      <CallToAction />
      <Footer />
    </div>
  );
};

export default HomePage;
