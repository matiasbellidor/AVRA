"use client";

import { useEffect, useRef, useState } from "react";

// Hero visual (2026-12-03): an interactive preview of a landing page built to convert, drawn in
// code. It shows the three things the offer is made of: a clear offer hierarchy (headline, one
// promise, one action), a short capture flow (pick a slot, confirm) and the funnel under it. The
// numbers are illustrative and the card says so. It plays the flow once by itself (not in a loop)
// and stops at the first touch; every state sits in the same grid cell, so nothing shifts.
const SLOTS = ["10:30", "12:00", "16:30", "18:00"];
const DAYS = ["Hoy", "Mañana", "Jueves"];
const VISITS = 1240;
const LEADS = 96;
const BOOKED = 31;
const rate = (n: number) => ((n / VISITS) * 100).toFixed(1).replace(".", ",");

export default function HeroLanding() {
  const [day, setDay] = useState(1);
  const [slot, setSlot] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const touched = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = window.setTimeout(() => { if (!touched.current) setSlot(2); }, 2600);
    const b = window.setTimeout(() => { if (!touched.current) setDone(true); }, 3900);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);

  const own = () => { touched.current = true; };
  const booked = BOOKED + (done ? 1 : 0);
  const leads = LEADS + (done ? 1 : 0);

  return (
    <figure className="hl" aria-label="Vista ilustrativa de una landing page que convierte visitas en reservas">
      <div className="hl__chrome">
        <span className="hl__url t-data">tunegocio.com.ar</span>
        <span className="hl__tag">Vista ilustrativa</span>
      </div>

      <div className="hl__page">
        <div className="hl__nav">
          <b>Barbería Norte</b>
          <span className="hl__navcta" aria-hidden="true">Reservar</span>
        </div>
        <p className="hl__h">Tu corte, en tu horario.</p>
        <p className="hl__sub">Elegí día y hora. Confirmamos por WhatsApp en minutos.</p>

        <div className="hl__book" data-done={done}>
          <div className="hl__form" aria-hidden={done} inert={done}>
            <div className="hl__row" role="group" aria-label="Día">
              {DAYS.map((d, i) => (
                <button key={d} type="button" className="hl__chip" aria-pressed={day === i} onClick={() => { own(); setDay(i); }}>
                  {d}
                </button>
              ))}
            </div>
            <div className="hl__row hl__row--slots" role="group" aria-label="Horario">
              {SLOTS.map((s, i) => (
                <button key={s} type="button" className="hl__chip t-data" aria-pressed={slot === i} onClick={() => { own(); setSlot(i); }}>
                  {s}
                </button>
              ))}
            </div>
            <button type="button" className="hl__go" disabled={slot === null} onClick={() => { own(); setDone(true); }}>
              {slot === null ? "Elegí un horario" : "Confirmar turno"}
            </button>
          </div>
          <div className="hl__ok" aria-hidden={!done} inert={!done} role="status">
            <span className="hl__tick" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="16" height="16"><path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
            <b>Turno confirmado</b>
            <span className="t-data">{DAYS[day]} · {SLOTS[slot ?? 2]}</span>
            <button type="button" className="hl__again" onClick={() => { own(); setDone(false); setSlot(null); }}>Probar de nuevo</button>
          </div>
        </div>
      </div>

      <dl className="hl__metrics">
        <div><dt>Visitas</dt><dd className="t-data">{VISITS.toLocaleString("es-AR")}</dd></div>
        <div><dt>Consultas</dt><dd className="t-data">{leads}</dd></div>
        <div><dt>Reservas</dt><dd className="t-data hl__hot">{booked}</dd></div>
        <div><dt>Conversión</dt><dd className="t-data hl__hot">{rate(booked)}%</dd></div>
      </dl>
      <figcaption className="hl__note">Datos ilustrativos. Cada paso del recorrido queda medido.</figcaption>
    </figure>
  );
}
