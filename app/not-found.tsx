import Link from "next/link";
import { Isotype } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <section className="page-hero on-light flex min-h-[80svh] items-center pt-[var(--header-h)]">
      <div className="wrap">
        <Isotype tone="light" className="h-16 w-auto" />
        <p className="t-label mt-10 font-mono text-muted">Error 404</p>
        <h1 className="t-h2 mt-4">
          Esta página <span className="em">no existe.</span>
        </h1>
        <p className="t-lead mt-6 max-w-[48ch] text-muted">Puede que el link esté mal escrito o que la página se haya movido.</p>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
          <Link href="/" className="btn btn-primary">
            Volver al inicio
          </Link>
          <Link href="/contacto" className="cta-link">
            Escribinos
          </Link>
        </div>
      </div>
    </section>
  );
}
