import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-zinc-950 flex flex-col items-center justify-center gap-6">
      <div className="flex items-center gap-2">
        <span className="w-3 h-3 rounded-full bg-emerald-500 animate-bounce [animation-delay:0ms]" />
        <span className="w-3 h-3 rounded-full bg-emerald-400 animate-bounce [animation-delay:150ms]" />
        <span className="w-3 h-3 rounded-full bg-emerald-500 animate-bounce [animation-delay:300ms]" />
      </div>
      <span className="font-mono text-[10px] tracking-[0.3em] text-zinc-600">
        DANNER.DEV
      </span>
    </div>
  );
}
