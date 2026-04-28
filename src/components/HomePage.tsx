import Hero from "./Hero";
import Services from "./Services";
import WhyChooseUs from "./WhyChooseUs";
import StatsBar from "./StatsBar";
import Testimonials from "./Testimonials";
import FAQ from "./FAQ";
import AIAdvisor from "./AIAdvisor";
import ContactForm from "./ContactForm";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <WhyChooseUs />
      <StatsBar />
      <Testimonials />
      <FAQ />
      <AIAdvisor />
      <ContactForm />
    </>
  );
}
