"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useId, useRef, useState } from "react";
import { sendLead } from "@/app/contacto/actions";
import { NEEDS, validateLead, type FieldErrors, type LeadField, type LeadState } from "@/lib/lead";
import { track } from "@/lib/analytics";
import { ph } from "@/content/placeholders";
import { SITE } from "@/content/site";
import WhatsAppLogo from "./WhatsAppLogo";

const RUBROS = ["Gastronomía", "Café", "Peluquería y estética", "Comercio", "Gimnasio", "Salud", "Estudio profesional", "Empresa con sucursales", "Otro"];
const CIUDADES = ["CABA", "Gran Buenos Aires", "La Plata", "Córdoba", "Rosario", "Mendoza", "Mar del Plata", "Otra"];
const STEP1: LeadField[] = ["nombre", "negocio", "rubro", "ciudad", "necesidad"];

type Variant = "full" | "short";

function Field({
  name, label, error, children, hint,
}: { name: string; label: string; error?: string; hint?: string; children: (ids: { id: string; describedBy?: string }) => React.ReactNode }) {
  const id = useId();
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  const describedBy = [hint ? hintId : "", error ? errId : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div className="field" data-invalid={error ? "true" : undefined}>
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      )}
      {children({ id, describedBy })}
      {error && (
        <p id={errId} className="field__error" data-field={name}>
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm({ variant = "full" }: { variant?: Variant }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(sendLead, { status: "idle" });
  const [step, setStep] = useState<1 | 2>(1);
  const [errors, setErrors] = useState<FieldErrors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const needName = useId();

  // Server answers: show its field errors and jump to the step that has them.
  // Adjusted during render (React's "previous value" pattern), not in an effect.
  const [seenState, setSeenState] = useState(state);
  if (state !== seenState) {
    setSeenState(state);
    if (state.status === "invalid") {
      setErrors(state.errors);
      if (variant === "full" && STEP1.some((f) => state.errors[f])) setStep(1);
    }
  }

  // Side effects only: analytics and moving focus to the result.
  useEffect(() => {
    if (state.status === "success") {
      track("form_submit", { variant });
      statusRef.current?.focus();
    }
    if (state.status === "error") statusRef.current?.focus();
  }, [state, variant]);

  // Coming from "Pedí tu propuesta" on /planes: start the message with the plan.
  useEffect(() => {
    if (variant !== "full") return;
    const plan = new URLSearchParams(window.location.search).get("plan");
    const names: Record<string, string> = { presencia: "Presencia", negocio: "Negocio", integral: "Integral" };
    const box = formRef.current?.querySelector<HTMLTextAreaElement>("[name='mensaje']");
    if (plan && names[plan] && box && !box.value) box.value = `Me interesa el plan ${names[plan]}.`;
  }, [variant]);

  // Focus the first invalid field after errors render (for the choice group, its first option).
  useEffect(() => {
    const first = formRef.current?.querySelector<HTMLElement>(
      "[aria-invalid='true'], fieldset[data-invalid] input[data-first]"
    );
    first?.focus();
  }, [errors, step]);

  const read = () => {
    const fd = new FormData(formRef.current!);
    const raw = Object.fromEntries(["nombre", "negocio", "rubro", "ciudad", "necesidad", "contacto", "mensaje"].map((k) => [k, String(fd.get(k) ?? "")]));
    return { raw, consent: fd.get("consent") === "on" };
  };

  const next = () => {
    const { raw } = read();
    const all = validateLead(raw, "full", true);
    const stepErrors = Object.fromEntries(Object.entries(all).filter(([k]) => STEP1.includes(k as LeadField))) as FieldErrors;
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length === 0) {
      setStep(2);
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLInputElement>("[name='contacto']")?.focus());
    }
  };

  // Dispatched by hand (not via the form `action` prop) so React does not reset
  // the fields when the server answers with an error: people keep what they typed.
  // The `action` attribute stays for the no-JS path.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { raw, consent } = read();
    const errs = validateLead(raw, variant, consent);
    if (Object.keys(errs).length) {
      setErrors(errs);
      if (variant === "full" && STEP1.some((f) => errs[f])) setStep(1);
      return;
    }
    setErrors({});
    const fd = new FormData(formRef.current!);
    startTransition(() => action(fd));
  };

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[20px] border border-mint p-8">
        <p className="t-h3">
          Listo. Te escribimos en menos de <span className="ph">{ph("SLA_RESPUESTA")}</span>.
        </p>
        <p className="mt-3 opacity-80">Si es urgente, escribinos por WhatsApp al {SITE.whatsapp.display}.</p>
      </div>
    );
  }

  const inputCls = "field__input";
  const err = (k: LeadField) => errors[k];

  return (
    <form ref={formRef} action={action} onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby={variant === "full" ? "form-step" : undefined}>
      <input type="hidden" name="variant" value={variant} />
      {/* Honeypot: hidden from people and assistive tech, filled by bots. */}
      <div aria-hidden="true" className="sr-only-soft">
        <label>
          Sitio web
          <input type="text" name="sitio_web" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {variant === "full" && (
        <div id="form-step">
          <p className="flex items-baseline justify-between text-[14px]">
            <span className="font-medium">
              Paso {step} de 2 · {step === 1 ? "Tu negocio" : "Cómo te contactamos"}
            </span>
            <span className="font-mono opacity-70">{step === 1 ? "50" : "100"}{String.fromCharCode(160)}%</span>
          </p>
          <div className="mt-3 grid grid-cols-2 gap-1" aria-hidden="true">
            <i className="h-1.5 rounded-full bg-[var(--accent)]" />
            <i className={`h-1.5 rounded-full transition-colors ${step === 2 ? "bg-[var(--accent)]" : "bg-current opacity-15"}`} />
          </div>
        </div>
      )}

      <div className="space-y-6" hidden={variant === "full" && step !== 1}>
        <Field name="nombre" label="Nombre" error={err("nombre")}>
          {({ id, describedBy }) => (
            <input id={id} name="nombre" autoComplete="name" className={inputCls} aria-invalid={!!err("nombre")} aria-describedby={describedBy} />
          )}
        </Field>
        {variant === "full" && (
          <>
            <Field name="negocio" label="Negocio" error={err("negocio")}>
              {({ id, describedBy }) => (
                <input id={id} name="negocio" autoComplete="organization" className={inputCls} aria-invalid={!!err("negocio")} aria-describedby={describedBy} />
              )}
            </Field>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field name="rubro" label="Rubro" hint="Escribilo o elegí uno de la lista." error={err("rubro")}>
                {({ id, describedBy }) => (
                  <>
                    <input id={id} name="rubro" list={`${id}-list`} className={inputCls} aria-invalid={!!err("rubro")} aria-describedby={describedBy} />
                    <datalist id={`${id}-list`}>
                      {RUBROS.map((r) => (
                        <option key={r} value={r} />
                      ))}
                    </datalist>
                  </>
                )}
              </Field>
              <Field name="ciudad" label="Ciudad" hint="Escribila o elegí una de la lista." error={err("ciudad")}>
                {({ id, describedBy }) => (
                  <>
                    <input id={id} name="ciudad" list={`${id}-list`} autoComplete="address-level2" className={inputCls} aria-invalid={!!err("ciudad")} aria-describedby={describedBy} />
                    <datalist id={`${id}-list`}>
                      {CIUDADES.map((r) => (
                        <option key={r} value={r} />
                      ))}
                    </datalist>
                  </>
                )}
              </Field>
            </div>
          </>
        )}
        <fieldset className="field" data-invalid={err("necesidad") ? "true" : undefined} aria-describedby={err("necesidad") ? `${needName}-err` : undefined}>
          <legend className="field__label">¿Qué necesitás?</legend>
          <div className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-4">
            {NEEDS.map((n, i) => (
              <label key={n} className="choice">
                <input type="radio" name="necesidad" value={n} data-first={i === 0 || undefined} className="sr-only-soft" />
                <span>{n}</span>
              </label>
            ))}
          </div>
          {err("necesidad") && (
            <p id={`${needName}-err`} className="field__error">
              {err("necesidad")}
            </p>
          )}
        </fieldset>
      </div>

      <div className="space-y-6" hidden={variant === "full" && step !== 2}>
        <Field name="contacto" label="WhatsApp o email" hint="Ej.: 11 2345 6789 o nombre@negocio.com" error={err("contacto")}>
          {({ id, describedBy }) => (
            <input id={id} name="contacto" inputMode="email" autoComplete="email" className={inputCls} aria-invalid={!!err("contacto")} aria-describedby={describedBy} />
          )}
        </Field>
        {variant === "full" && (
          <Field name="mensaje" label="Mensaje (opcional)" error={err("mensaje")}>
            {({ id, describedBy }) => <textarea id={id} name="mensaje" rows={4} className={`${inputCls} min-h-28 py-3`} aria-invalid={!!err("mensaje")} aria-describedby={describedBy} />}
          </Field>
        )}
        <div className="field" data-invalid={err("consent") ? "true" : undefined}>
          <label className="flex items-start gap-3 text-[15px]">
            <input type="checkbox" name="consent" className="consent-box mt-0.5" aria-invalid={!!err("consent")} aria-describedby={err("consent") ? "consent-err" : undefined} />
            <span>
              Estoy de acuerdo. Usamos estos datos solo para responderte.{" "}
              <Link href="/privacidad" className="link">
                Ver privacidad
              </Link>
              .
            </span>
          </label>
          {err("consent") && (
            <p id="consent-err" className="field__error">
              {err("consent")}
            </p>
          )}
        </div>
      </div>

      {state.status === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="field__alert">
          <p>
            No pudimos enviarlo. Probá de nuevo o{" "}
            <a href={SITE.whatsapp.href} target="_blank" rel="noopener noreferrer" className="link" data-where="form-error">
              escribinos por WhatsApp
            </a>
            .
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4 pt-2">
        {variant === "full" && step === 1 ? (
          <button type="button" onClick={next} className="btn btn-primary">
            Siguiente
          </button>
        ) : (
          <>
            <button type="submit" className="btn btn-primary" aria-disabled={pending} disabled={pending} data-cta="Enviar consulta" data-where={`form-${variant}`}>
              {pending ? "Enviando…" : "Enviar consulta"}
            </button>
            {variant === "full" && (
              <button type="button" onClick={() => setStep(1)} className="btn btn-ghost">
                Volver
              </button>
            )}
          </>
        )}
        {variant === "short" && (
          <a href={SITE.whatsapp.href} target="_blank" rel="noopener noreferrer" className="wa-pill" data-where="form-short">
            <WhatsAppLogo size={28} />
            <span className="wa-pill__txt">Escribinos por WhatsApp</span>
            <span className="wa-pill__gap" aria-hidden="true" />
          </a>
        )}
      </div>
    </form>
  );
}
