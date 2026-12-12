import type { Metadata } from "next";
import "../pitch.css";
import PageHero from "@/components/PageHero";
import PitchGate from "@/components/PitchGate";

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
        title="Material interno de AVRA"
        lead="Se abre con la contraseña que te pasa Matías."
      />
      <section className="pt-wrap wrap py-14 lg:py-20" aria-label="Pitches">
        <PitchGate />
      </section>
    </>
  );
}
