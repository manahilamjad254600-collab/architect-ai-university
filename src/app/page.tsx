import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Programs from "@/components/Programs";
import AIAssistant from "@/components/AIAssistant";
import Testimonials from "@/components/Testimonials";
import Stats from "@/components/Stats";
import Companies from "@/components/Companies";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Programs />
      <AIAssistant />
      <Testimonials />
      <Companies />
      <FAQ />
      <CTA />
    </>
  );
}