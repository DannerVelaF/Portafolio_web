import { useState, useEffect, useRef } from "react";
import { List, X, FilePdf, SunDim, MoonStars } from "@phosphor-icons/react";

interface NavLink {
  href: string;
  label: string;
  variant?: "cta";
}

const NAV_LINKS: NavLink[] = [
  { href: "#sobre-mi", label: "Sobre Mí" },
  { href: "#stack", label: "Stack" },
  { href: "#soluciones", label: "Soluciones" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#contacto", label: "Contacto", variant: "cta" },
];

const SECTION_IDS = ["sobre-mi", "stack", "soluciones", "proyectos", "experiencia", "contacto"];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isDark, setIsDark] = useState(true);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    sections.forEach((el) => observerRef.current?.observe(el!));

    return () => observerRef.current?.disconnect();
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light") setIsDark(false);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("light", !next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const handleNavClick = () => setMenuOpen(false);

  const isActive = (href: string) => {
    const id = href.replace("#", "");
    return activeSection === id ? "nav-text-active" : "";
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-zinc-950/80 backdrop-blur-md nav-blend">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-mono text-sm tracking-widest font-semibold group">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 group-hover:scale-125 transition-transform" />
          DANNER.DEV
        </a>

        <nav className="hidden md:flex items-center gap-4 text-sm font-medium">
          {NAV_LINKS.map((link) =>
            link.variant === "cta" ? (
              <a
                key={link.href}
                href={link.href}
                className="nav-btn px-3 py-1.5 rounded-full border transition-all"
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className={`nav-text transition-colors ${isActive(link.href)}`}
              >
                {link.label}
              </a>
            )
          )}
          <a
            href="/DannerVela_cv.pdf"
            target="_blank"
            rel="noreferrer"
            className="nav-btn px-3 py-1.5 rounded-full border transition-all text-sm font-medium flex items-center gap-1.5"
            aria-label="Descargar CV"
          >
            <FilePdf className="w-3.5 h-3.5" />
            Descargar CV
          </a>
          <button
            onClick={toggleTheme}
            className="nav-btn w-9 h-9 rounded-full border transition-all flex items-center justify-center cursor-pointer"
            aria-label={isDark ? "Activar modo claro" : "Activar modo oscuro"}
          >
            {isDark ? <SunDim className="w-4 h-4" /> : <MoonStars className="w-4 h-4" />}
          </button>
        </nav>

        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-300 hover:text-emerald-400 transition-all flex items-center justify-center cursor-pointer"
            aria-label={isDark ? "Activar modo claro" : "Activar modo oscuro"}
          >
            {isDark ? <SunDim className="w-4 h-4" /> : <MoonStars className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-300 hover:text-emerald-400 transition-colors cursor-pointer"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <List className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <>
          <div
            className="fixed inset-0 overlay-blend backdrop-blur-sm md:hidden z-40"
            onClick={handleNavClick}
            aria-hidden="true"
          />
          <nav className="absolute top-16 left-0 w-full border-b nav-blend-mobile backdrop-blur-md md:hidden z-50 px-6 pb-6 pt-4 flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  link.variant === "cta"
                    ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-center"
                    : "nav-text hover:bg-zinc-900 hover:text-zinc-100"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/DannerVela_cv.pdf"
              target="_blank"
              rel="noreferrer"
              onClick={handleNavClick}
              className="nav-btn px-4 py-3 rounded-xl border transition-all text-sm font-medium text-center"
            >
              Descargar CV
            </a>
          </nav>
        </>
      )}
    </header>
  );
}
