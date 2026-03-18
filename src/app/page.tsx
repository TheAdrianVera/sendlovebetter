import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { HowItWorks } from "./components/HowItWorks";
import { CrisisResources } from "./components/CrisisResources";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <div className="size-full">
      <Hero />
      <Features />
      <HowItWorks />
      <CrisisResources />
      <CTA />
      <Footer />
    </div>
  );
}
