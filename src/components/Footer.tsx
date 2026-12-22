import React from "react";
import { Link as LinkIcon, Github } from "../utils/icons";
import { useLanguage } from "../contexts/LanguageContext";
import { FooterLink } from "../types";
import { useViewportScale } from "../hooks/useViewportScale";
import { getIconSize } from "../utils/favicon";

interface FooterProps {
  github?: string;
  links?: FooterLink[];
}

export const Footer: React.FC<FooterProps> = ({ github, links }) => {
  const { t } = useLanguage();
  const viewportScale = useViewportScale();
  const s = (n: number) => getIconSize(n, viewportScale);

  return (
    <footer className="relative z-10 text-center text-sm">
      <div
        className="relative isolation-isolate overflow-hidden flex flex-col md:flex-row justify-center items-center gap-4 px-6 py-5 border-t bg-white/60 dark:bg-slate-900/60 border-white/40 dark:border-white/10 text-slate-700 dark:text-white/90 transition-colors duration-500"
        style={{
          backdropFilter: "blur(var(--glass-blur)) saturate(180%)",
          WebkitBackdropFilter: "blur(var(--glass-blur)) saturate(180%)",
          textShadow: "0 1px 2px rgba(0,0,0,0.12)",
        }}
      >
        <div className="absolute inset-0 z-0 glass-noise pointer-events-none opacity-50" />
        <div className="absolute inset-0 pointer-events-none z-0 bg-gradient-to-br from-white/[0.3] dark:from-white/[0.02] via-transparent to-transparent dark:to-black/[0.1]" />
        <div className="relative z-10 flex flex-wrap justify-center gap-y-2 gap-x-6">
          {links?.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[var(--theme-primary)] cursor-pointer transition-colors"
            >
              <LinkIcon size={s(18)} /> {link.title}
            </a>
          ))}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[var(--theme-primary)] cursor-pointer transition-colors"
            >
              <Github size={s(18)} /> {t("about_us") || "GitHub"}
            </a>
          )}
        </div>
        <div className="relative z-10 flex items-center shrink-0">
          <p>
            {t("copyright")} © {new Date().getFullYear()} ModernNav
            <span className="mx-2">|</span>
            <span>{t("powered_by")}</span>
          </p>
          <a
            href="https://github.com/lyan0220/ModernNav"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 font-semibold hover:text-[var(--theme-primary)] transition-colors"
          >
            Lyan
          </a>
        </div>
      </div>
    </footer>
  );
};
