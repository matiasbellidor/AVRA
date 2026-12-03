"use client";

import { useId, useState } from "react";
import WhatsAppLogo from "../WhatsAppLogo";
import { waLink } from "@/content/site";

const OPTIONS = ["Web / Landing", "Redes & Creadores", "Todo junto"] as const;
type ServiceOption = (typeof OPTIONS)[number];

export default function ClosingMicroForm() {
  const brandId = useId();
  const waId = useId();
  const [brand, setBrand] = useState("");
  const [need, setNeed] = useState<ServiceOption>("Todo junto");
  const [whatsapp, setWhatsapp] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanBrand = brand.trim();
    const cleanWa = whatsapp.trim();

    if (cleanBrand.length < 2) {
      setError("Contanos el nombre de tu marca o rubro.");
      return;
    }
    if (cleanWa.replace(/\D/g, "").length < 8) {
      setError("Dejanos tu número de WhatsApp para responderte.");
      return;
    }

    setError(null);
    const message = `Hola AVRA, mi marca o rubro es "${cleanBrand}". Quiero potenciar: ${need}. Mi WhatsApp es ${cleanWa}. Quiero agendar el diagnóstico gratuito de 15 minutos.`;
    const url = waLink(message);
    setSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="closing__form" aria-label="Consulta rápida por WhatsApp">
      <div className="closing__form-grid">
        <div className="closing__field">
          <label htmlFor={brandId} className="closing__label">
            Tu marca o rubro
          </label>
          <input
            id={brandId}
            type="text"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            placeholder="Ej: Barbería, café, estudio..."
            className="field__input"
            autoComplete="organization"
          />
        </div>

        <div className="closing__field">
          <label htmlFor={waId} className="closing__label">
            Tu WhatsApp
          </label>
          <input
            id={waId}
            type="tel"
            inputMode="tel"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="Ej: 11 6830 0606"
            className="field__input"
            autoComplete="tel"
          />
        </div>
      </div>

      <fieldset className="closing__pills">
        <legend className="closing__label">¿Qué necesitás potenciar?</legend>
        <div className="closing__pill-row">
          {OPTIONS.map((opt) => {
            const checked = need === opt;
            return (
              <label key={opt} className={`closing__pill ${checked ? "is-checked" : ""}`}>
                <input
                  type="radio"
                  name="closing-need"
                  value={opt}
                  checked={checked}
                  onChange={() => setNeed(opt)}
                  className="sr-only-soft"
                />
                <span>{opt}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="field__error text-left">
          {error}
        </p>
      )}

      <div className="closing__submit-wrap">
        <button
          type="submit"
          className="btn btn-primary btn-logo btn-lg btn-glint w-full sm:w-auto"
          data-magnetic
          data-cta="Enviar consulta rápida"
          data-where="closing-micro-form"
        >
          <span className="btn-logo__ico" aria-hidden="true">
            <WhatsAppLogo size={22} />
          </span>
          Agendar diagnóstico gratuito (15{String.fromCharCode(160)}min)
        </button>
        <p className="closing__micro">Te llevás un plan de acción concreto en 15 min, sin costo.</p>
      </div>

      {sentUrl && (
        <p role="status" className="text-[14px] text-mint-ink">
          Se abrió WhatsApp con tu mensaje listo.{" "}
          <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="link font-bold">
            Abrir de nuevo si no se abrió →
          </a>
        </p>
      )}
    </form>
  );
}
