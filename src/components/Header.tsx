import { useState, useEffect } from "react";
import { List, X, FilePdf } from "@phosphor-icons/react";

interface NavLink {
  href: string;
  label: string;
  variant?: "cta";
}

const NAV_LINKS: NavLink[] = [
  { href: "#sobre-mi", label: "Sobre Mí" },
  { href: "#stack", label: "Stack" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#contacto", label: "Contacto", variant: "cta" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-mono text-sm tracking-widest font-semibold group">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 group-hover:scale-125 transition-transform" />
          DANNER.DEV
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-400 font-medium">
          {NAV_LINKS.map((link) =>
            link.variant === "cta" ? (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 hover:border-emerald-500/50 text-zinc-300 hover:text-emerald-400 transition-all"
              >
                {link.label}
              </a>
            ) : (
              <a key={link.href} href={link.href} className="hover:text-zinc-100 transition-colors">
                {link.label}
              </a>
            )
          )}
          <a
            href="/Portafolio_web/DannerVela_cv.pdf"
            target="_blank"
            rel="noreferrer"
            className="px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 hover:border-emerald-500/50 text-zinc-300 hover:text-emerald-400 transition-all text-sm font-medium flex items-center gap-1.5"
            aria-label="Descargar CV"
          >
            <FilePdf className="w-3.5 h-3.5" />
            Descargar CV
          </a>
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-300 hover:text-emerald-400 transition-colors cursor-pointer"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <List className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <>
          <div
            className="fixed inset-0 bg-zinc-950/60 backdrop-blur-sm md:hidden z-40"
            onClick={handleNavClick}
            aria-hidden="true"
          />
          <nav className="absolute top-16 left-0 w-full border-b border-zinc-900 bg-zinc-950/95 backdrop-blur-md md:hidden z-50 px-6 pb-6 pt-4 flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  link.variant === "cta"
                    ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-center"
                    : "text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/Portafolio_web/DannerVela_cv.pdf"
              target="_blank"
              rel="noreferrer"
              onClick={handleNavClick}
              className="px-4 py-3 rounded-xl text-sm font-medium border border-zinc-800 bg-zinc-900/50 text-zinc-300 hover:bg-zinc-900 hover:border-emerald-500/50 hover:text-emerald-400 transition-all text-center"
            >
              Descargar CV
            </a>
          </nav>
        </>
      )}
    </header>
  );
}
