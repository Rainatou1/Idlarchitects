"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import type { Locale } from "./projects";

export function Header({ locale, alternate, section }: {
  locale: Locale; alternate: string; section: string;
}) {
  const fr = locale === "fr";
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const links = [
    ["projects", fr ? "Projets" : "Projects"],
    ["about", fr ? "Agence" : "Studio"],
    ["contact", "Contact"],
  ];
  return (
    <header className={open ? "expanded" : ""} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        button.current?.focus();
      }
    }}>
      <Link className="mark" href={"/" + locale} aria-label="Ismael Dan Lele Architectes">IDL</Link>
      <button ref={button} type="button" aria-expanded={open} aria-controls="navigation"
        aria-label={open ? (fr ? "Fermer le menu" : "Close menu") : (fr ? "Ouvrir le menu" : "Open menu")}
        onClick={() => setOpen(!open)}>
        <svg aria-hidden="true" width="28" height="24" viewBox="0 0 28 24" stroke="currentColor" strokeWidth="1.5">
          <path d="M1 4h26M1 12h26M1 20h26" />
        </svg>
      </button>
      <nav id="navigation" aria-label={fr ? "Navigation principale" : "Main navigation"}>
        {links.map(([path, text]) =>
          <Link key={path} aria-current={section === path ? "page" : undefined}
            onClick={() => setOpen(false)} href={`/${locale}/${path}`}>{text}</Link>
        )}
      </nav>
      <div className="languages">
        {(["fr", "en"] as const).map((lang) => lang === locale ?
          <span key={lang} aria-current="true">{lang}</span> :
          <Link key={lang} href={alternate} hrefLang={lang} lang={lang}
            aria-label={fr ? "English" : "Français"}>{lang}</Link>)}
      </div>
    </header>
  );
}
