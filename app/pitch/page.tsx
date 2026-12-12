import type { Metadata } from "next";
import "../pitch.css";
import PageHero from "@/components/PageHero";
import PitchTabs from "@/components/PitchTabs";

// Internal page: not indexed, not in the nav or the sitemap. The way in is the padlock in the footer.
export const metadata: Metadata = {
  title: "Pitch interno",
  robots: { index: false, follow: false },
  alternates: { canonical: "/pitch" },
};

export default function PitchPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Inicio", href: "/" }, { label: "Pitch interno" }]}
        eyebrow="Uso interno"
        title="Dos pitches para vender AVRA y para sumar gente"
        lead="Uno para quien ofrece los servicios y usa la landing como presentación. Otro para quien se suma a conseguir clientes a comisión."
      />
      <section className="pt-wrap wrap py-14 lg:py-20" aria-label="Pitches">
        <PitchTabs />
      </section>
    </>
  );
}
