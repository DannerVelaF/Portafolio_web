import { useState, useEffect } from "react";
import { List, X, ArrowUpRight } from "@phosphor-icons/react";

const links = [["#sobre-mi", "Perfil"], ["#proyectos", "Proyectos"], ["#soluciones", "Servicios"], ["#experiencia", "Trayectoria"]] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  return <header className="sticky top-0 z-50 border-b border-[#193126]/10 bg-[#f4f1e9]/90 backdrop-blur-md"><div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-6 lg:px-10"><a href="#" className="font-mono text-xs font-medium tracking-[.18em] text-[#193126]">DANNER / VELA</a><nav className="hidden items-center gap-7 md:flex">{links.map(([href, label]) => <a key={href} href={href} className="text-sm text-[#526358] transition-colors hover:text-[#193126]">{label}</a>)}<a href="#contacto" className="inline-flex items-center gap-2 rounded-full bg-[#193126] px-4 py-2 text-sm text-[#f4f1e9] transition-transform hover:-translate-y-0.5">Hablemos <ArrowUpRight className="h-3.5 w-3.5" /></a></nav><button type="button" onClick={() => setOpen(!open)} aria-label={open ? "Cerrar menú" : "Abrir menú"} className="grid h-10 w-10 place-items-center border border-[#193126]/15 md:hidden">{open ? <X /> : <List />}</button></div>{open && <nav className="absolute left-0 top-[74px] flex w-full flex-col border-b border-[#193126]/10 bg-[#f4f1e9] px-6 py-6 md:hidden">{links.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)} className="border-b border-[#193126]/10 py-4 text-lg font-medium">{label}</a>)}<a href="#contacto" onClick={() => setOpen(false)} className="mt-5 bg-[#193126] px-4 py-3 text-center text-[#f4f1e9]">Hablemos</a></nav>}</header>;
}
