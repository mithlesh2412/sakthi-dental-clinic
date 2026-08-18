import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBanner from "./components/TrustBanner";
import WhyChooseUs from "./components/WhyChooseUs";
import Treatments from "./components/Treatments";
import DoctorPreview from "./components/DoctorPreview";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-20">
        {/* Hero Section */}
        <Hero />

        {/* Trust / Assurance Banner */}
        <TrustBanner />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Treatments / Services */}
        <Treatments />

        {/* Doctor / About Preview */}
        <DoctorPreview />

        {/* Patient Testimonials */}
        <Testimonials />

        {/* Appointment CTA */}
        <CTA />

        {/* Contact / Appointment Form */}
        <ContactForm />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
