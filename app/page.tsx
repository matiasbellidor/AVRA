import Hero from "@/components/home/Hero";
import World from "@/components/home/World";
import Segments from "@/components/home/Segments";
import Services from "@/components/home/Services";
import Vision from "@/components/home/Vision";
import PlansSummary from "@/components/home/PlansSummary";
import Process from "@/components/Process";
import Work from "@/components/home/Work";
import Team from "@/components/home/Team";
import FinalCta from "@/components/home/FinalCta";

// Home order follows the master prompt (§4): Hero → journey → who it is for →
// services → Vision Intelligence → plans → how we work → work → team → CTA.
export default function Home() {
  return (
    <>
      <Hero />
      <World />
      <Segments />
      <Services />
      <Vision />
      <PlansSummary />
      <Process />
      <Work />
      <Team />
      <FinalCta />
    </>
  );
}
