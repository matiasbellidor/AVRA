import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { SITE } from "@/content/site";
import { ph } from "@/content/placeholders";

export const metadata: Metadata = {
  title: "Privacidad",
  description: "Qué datos usa AVRA, para qué, cuánto tiempo y cómo pedir que los borremos. Incluye las reglas de Vision Intelligence.",
  alternates: { canonical: "/privacidad" },
};

// Provisional policy: the legal framework and retention policy are still open
// ([MARCO_LEGAL_AAIP], [POLITICA_RETENCION]); this page says so.
const deleteHref = `https://wa.me/5491168300606?text=${encodeURIComponent("Hola AVRA, quiero que borren mis datos personales.")}`;

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-line py-10">
      <h2 id={id} className="t-h3">
        {title}
      </h2>
      <div className="mt-4 max-w-[68ch] space-y-3 text-muted">{children}</div>
    </section>
  );
}

export default function PrivacidadPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Privacidad" }]}
        eyebrow="Versión provisoria · 1 de diciembre de 2026"
        title="Privacidad"
        lead={<p>Usamos tus datos solo para responderte. Y en Vision Intelligence medimos sin identificar a nadie.</p>}
      />
      <div className="on-light pb-24 pt-6">
        <div className="wrap max-w-[900px]">
          <p className="rounded-[14px] border border-dashed border-ink/30 p-5 text-[15px]">
            Esta política está en revisión legal. Marco aplicable: <span className="ph">{ph("MARCO_LEGAL_AAIP")}</span>. Retención:{" "}
            <span className="ph">{ph("POLITICA_RETENCION")}</span>.
          </p>

          <Block id="responsable" title="Quién es responsable">
            <p>
              AVRA, estudio de marketing y tecnología, Argentina. Contacto: WhatsApp {SITE.whatsapp.display} o <span className="ph">{ph("EMAIL_CONTACTO")}</span>.
            </p>
          </Block>

          <Block id="datos" title="Qué datos juntamos">
            <p>Los que nos das en el formulario: nombre, negocio, rubro, ciudad, qué necesitás, WhatsApp o email y, si querés, un mensaje.</p>
            <p>No pedimos datos sensibles ni datos de tarjetas.</p>
          </Block>

          <Block id="uso" title="Para qué los usamos">
            <p>Para responder tu consulta y, si avanzamos, preparar una propuesta. No te sumamos a listas de envío ni compartimos tus datos con terceros para publicidad.</p>
            <p>
              El formulario envía los datos a <span className="ph">{ph("DESTINO_FORM")}</span>, que los procesa solo para que podamos leerlos.
            </p>
          </Block>

          <Block id="tiempo" title="Cuánto tiempo los guardamos">
            <p>
              El tiempo necesario para responderte y, si trabajamos juntos, para la relación comercial: <span className="ph">{ph("POLITICA_RETENCION")}</span>.
            </p>
          </Block>

          <Block id="derechos" title="Tus derechos y cómo pedir que borremos tus datos">
            <p>Podés pedir acceso, rectificación, actualización o supresión de tus datos en cualquier momento.</p>
            <p>
              {/* Red = delete (Matías's button-colour rule): it asks us to erase data. */}
              <a
                href={deleteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn mt-2 text-[var(--err)] shadow-[inset_0_0_0_1.5px_var(--err)]"
                data-where="privacidad-borrar"
              >
                Pedí que borremos tus datos
              </a>
            </p>
            <p className="text-[14px]">
              El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en forma gratuita a intervalos no inferiores a seis meses, salvo
              que se acredite un interés legítimo al efecto conforme lo establecido en el artículo 14, inciso 3 de la Ley Nº 25.326. La Agencia de Acceso a la Información
              Pública, en su carácter de Órgano de Control de la Ley Nº 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten
              afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.
            </p>
          </Block>

          <Block id="cookies" title="Cookies y medición del sitio">
            <p>
              Hoy el sitio no usa cookies de analítica ni de publicidad. Cuando sumemos una herramienta de medición (<span className="ph">{ph("ANALYTICS")}</span>) y esa
              herramienta use cookies, te vamos a pedir permiso antes de activarla.
            </p>
          </Block>

          <Block id="vision" title="Vision Intelligence: medir sin identificar">
            <ul className="list-disc space-y-2 pl-5">
              <li>Sin reconocimiento facial ni identificación de personas: el sistema cuenta y agrega.</li>
              <li>Solo métricas agregadas: ocupación por franja, flujo por zona, tiempos de espera y mapas de calor.</li>
              <li>El video se procesa y se descarta; no guardamos imágenes de personas.</li>
              <li>El local muestra un cartel visible que informa la medición.</li>
              <li>Los datos de Vision Intelligence son del cliente; AVRA los procesa solo para generar las métricas acordadas.</li>
              <li>Todo lo que mostramos en este sitio es una simulación con IDs ficticios, nunca imágenes de cámaras reales.</li>
            </ul>
            <p>
              Retención: <span className="ph">{ph("POLITICA_RETENCION")}</span>. Marco legal y cartelería: <span className="ph">{ph("MARCO_LEGAL_AAIP")}</span>.
            </p>
          </Block>

          <Block id="cambios" title="Cambios">
            <p>
              Si cambiamos esta política, publicamos la versión nueva acá con su fecha. ¿Dudas? <Link href="/contacto" className="link">Escribinos</Link>.
            </p>
          </Block>
        </div>
      </div>
    </>
  );
}
