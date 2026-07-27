import { GithubLogo, LinkedinLogo } from "@phosphor-icons/react";

const SOCIAL_LINKS = [
  { href: "https://github.com/DannerVelaF", icon: GithubLogo, label: "GitHub" },
  { href: "https://www.linkedin.com/in/danner-alejandro-vela-fuentes-17a8b5242", icon: LinkedinLogo, label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-900 py-12 bg-zinc-950">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-xs text-zinc-500 font-mono">
          © {new Date().getFullYear()} DANNER.DEV
        </p>
        <div className="flex items-center gap-5">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 hover:text-emerald-400 transition-colors"
              aria-label={link.label}
            >
              <link.icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
