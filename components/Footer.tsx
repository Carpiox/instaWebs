import Link from "next/link";

const waLink = "https://wa.me/34631905702?text=Hola,%20quiero%20información%20sobre%20mi%20web";
const phoneLink = "tel:+34631905702";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505]">
      <div className="section-container py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-electric/50 bg-electric/10 text-electric">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M13.2 2 4 13.2h6.2L8.8 22 20 10.8h-6.1L13.2 2Z" />
                </svg>
              </span>
              <span className="font-display text-4xl leading-none">InstaWebs</span>
            </div>
            <p className="mt-3 text-sm text-white/75">Tu web en 5 días. Sin compromiso.</p>
            <p className="mt-4 text-sm text-white/65">
              Diseño web rápido y asequible para pymes y negocios locales en España.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-electric">Enlaces</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/78">
              <li>
                <Link href="#servicios" className="transition hover:text-electric">
                  Servicios
                </Link>
              </li>
              <li>
                <Link href="#proceso" className="transition hover:text-electric">
                  Proceso
                </Link>
              </li>
              <li>
                <Link href="#precios" className="transition hover:text-electric">
                  Precios
                </Link>
              </li>
              <li>
                <Link href="#portfolio" className="transition hover:text-electric">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="#faq" className="transition hover:text-electric">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-electric">Contacto</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/78">
              <li>
                WhatsApp:{" "}
                <a href={waLink} target="_blank" rel="noreferrer" className="text-electric hover:text-white">
                  631905702
                </a>
              </li>
              <li>
                Teléfono:{" "}
                <a href={phoneLink} className="text-electric hover:text-white">
                  631905702
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/55">
        © 2025 InstaWebs.es · Hecho con ⚡ en España
      </div>
    </footer>
  );
}
