import "./home.css";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import Vignette from "@/components/home/Vignette";
import BrandGrowthStory from "@/components/home/BrandGrowthStory";
import World from "@/components/home/World";
import Services from "@/components/home/Services";
import Work from "@/components/home/Work";
import Steps from "@/components/home/Steps";
import Webs from "@/components/home/Webs";
import Team from "@/components/home/Team";
import HomeFaq from "@/components/home/HomeFaq";
import Closing from "@/components/home/Closing";

// Home (2026-12-02 v4.1). The order is the psychology of the visit: curiosity → transformation →
// proof → process → investment → trust. One numbered sheet each, 01 to 07, no repeats:
// hero (what the studio does, no prices, no call), 01 the growth story in four acts, 02 the 3D
// journey (scroll world: web on a phone → street → inside the local → overhead → green candles; it
// came back on request, without the Computer Vision overlay), 03 the three pillars, 04 projects,
// 05 how the work runs (a numeral that morphs between steps), 06 investment and formats (the only
// place with prices), 07 who answers plus the questions, and the close with the inline form.
// Motion system: text arrives (components/fx/Split, RevealObserver), images and space travel with
// the scroll (app/home.css), the cursor adds depth on desktop (components/fx/PointerFX).
export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Vignette />
      <BrandGrowthStory />
      <World />
      <Services />
      <Work />
      <Steps />
      <Webs />
      <Team />
      <HomeFaq />
      <Closing />
    </>
  );
}
