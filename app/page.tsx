import ContactNewsletter from "@/components/ContactNewsletter";
import Compliance from "@/components/Compliance";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Spectra from "@/components/Spectra";
import Testimonials from "@/components/Testimonials";
import Workflow from "@/components/Workflow";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <Compliance />
        <Spectra />
        <Workflow />
        <Testimonials />
        <ContactNewsletter />
      </main>
      <Footer />
    </>
  );
}
