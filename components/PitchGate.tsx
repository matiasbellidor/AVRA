"use client";

import { useRef, useState } from "react";
import enc from "@/content/pitch.enc.json";
import type { PitchData } from "@/lib/pitch";
import PitchTabs from "./PitchTabs";

const LENGTH = 6;
const bytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));

async function decrypt(pin: string): Promise<PitchData> {
  const raw = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: bytes(enc.salt), iterations: enc.iterations, hash: "SHA-256" },
    raw,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(enc.iv) }, key, bytes(enc.data));
  return JSON.parse(new TextDecoder().decode(plain));
}

export default function PitchGate() {
  const [digits, setDigits] = useState<string[]>(Array(LENGTH).fill(""));
  const [data, setData] = useState<PitchData | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);

  if (data) return <PitchTabs data={data} />;

  const submit = async (pin: string) => {
    if (busy || pin.length < LENGTH) return;
    if (!window.crypto?.subtle) return setError("Este navegador no puede abrirlo. Entrá por la dirección https.");
    setBusy(true);
    try {
      setData(await decrypt(pin));
    } catch {
      setError("Contraseña incorrecta.");
      setDigits(Array(LENGTH).fill(""));
      boxes.current[0]?.focus();
    }
    setBusy(false);
  };

  const write = (from: number, text: string) => {
    const typed = text.replace(/\D/g, "").slice(0, LENGTH - from);
    if (!typed) return;
    const next = [...digits];
    [...typed].forEach((d, k) => (next[from + k] = d));
    setDigits(next);
    setError("");
    boxes.current[Math.min(from + typed.length, LENGTH - 1)]?.focus();
    if (next.every(Boolean)) void submit(next.join(""));
  };

  const onKey = (i: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const at = digits[i] ? i : Math.max(i - 1, 0);
      setDigits(digits.map((d, k) => (k === at ? "" : d)));
      boxes.current[at]?.focus();
    } else if (e.key === "ArrowLeft") boxes.current[i - 1]?.focus();
    else if (e.key === "ArrowRight") boxes.current[i + 1]?.focus();
  };

  return (
    <form
      className="pt-gate"
      onSubmit={(e) => {
        e.preventDefault();
        void submit(digits.join(""));
      }}
    >
      <p id="pt-gate-label" className="pt-h">Contraseña de 6 números</p>
      <div role="group" aria-labelledby="pt-gate-label" className="pt-pin">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              boxes.current[i] = el;
            }}
            type="password"
            inputMode="numeric"
            autoComplete="off"
            aria-label={`Número ${i + 1} de ${LENGTH}`}
            aria-invalid={error ? true : undefined}
            value={d}
            onChange={(e) => write(i, d ? e.target.value.replace(d, "") : e.target.value)}
            onPaste={(e) => {
              e.preventDefault();
              write(0, e.clipboardData.getData("text"));
            }}
            onKeyDown={(e) => onKey(i, e)}
            onFocus={(e) => e.target.select()}
          />
        ))}
      </div>
      <p role="alert" className="pt-err">{error}</p>
      <button type="submit" className="btn btn-primary" disabled={busy}>
        {busy ? "Verificando…" : "Entrar"}
      </button>
    </form>
  );
}
