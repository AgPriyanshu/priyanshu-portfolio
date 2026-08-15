import { Hero } from "@/components/hero";
import { ProofBar } from "@/components/proof-bar";
import { Services } from "@/components/services";
import { InfrastructureSection } from "@/components/infrastructure-section";
import { SelectedWork } from "@/components/selected-work";
import { Experience } from "@/components/experience";
import { PatentStrip } from "@/components/patent-strip";
import { TechStack } from "@/components/tech-stack";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <ProofBar />
      <Services />
      <InfrastructureSection />
      <SelectedWork />
      <Experience />
      <PatentStrip />
      <TechStack />
      <Contact />
    </div>
  );
}
