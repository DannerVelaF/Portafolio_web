import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center" style={{ backgroundColor: "var(--page-bg)" }}>
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-emerald-500 animate-ping" />
        <span className="font-mono text-xs tracking-widest" style={{ color: "var(--page-text-muted)" }}>
          CARGANDO
        </span>
      </div>
    </div>
  );
}
