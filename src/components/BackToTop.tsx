import { useState, useEffect } from "react";
import { CaretUp } from "@phosphor-icons/react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Volver al inicio"
      className={`fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full border border-zinc-800 bg-zinc-950/80 backdrop-blur-sm text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 active:scale-90 transition-all duration-300 flex items-center justify-center cursor-pointer ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <CaretUp className="w-5 h-5" />
    </button>
  );
}
