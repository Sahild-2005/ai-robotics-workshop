import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WorkshopDetails from "./components/WorkshopDetails";
import WhyJoin from "./components/WhyJoin";
import LearningOutcomes from "./components/LearningOutcomes";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import RegistrationForm from "./components/RegistrationForm";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <WorkshopDetails />
      <WhyJoin />
      <LearningOutcomes />
      <Testimonials />
      <FAQ />
      <RegistrationForm />
      <Footer />
    </>
  );
}

export default App;