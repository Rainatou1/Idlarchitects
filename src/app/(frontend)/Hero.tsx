"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useEffectEvent, useState } from "react";
import type { Locale } from "./projects";

type Slide = { src: string; alt: string; title: string };

export function Hero({ slides, locale }: { slides: Slide[]; locale: Locale }) {
  const fr = locale === "fr";
  const [failed, setFailed] = useState<string[]>([]);
  const [ready, setReady] = useState<string[]>([]);
  const [active, setActive] = useState("");
  const [previous, setPrevious] = useState("");
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const photos = slides.filter(photo => !failed.includes(photo.src));
  if (!photos.length) photos.push({
    src: "/illustration.jpg",
    alt: fr ? "Maison contemporaine au crépuscule" : "Contemporary house at dusk",
    title: fr ? "Illustration temporaire · Unsplash" : "Placeholder image · Unsplash",
  });
  const index = Math.max(0, photos.findIndex(photo => photo.src === active));
  const current = photos[index];
  const next = photos[(index + 1) % photos.length];
  const rotating = photos.length > 1 && !paused && !reduced;

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const advance = useEffectEvent(() => {
    if (ready.includes(next.src)) {
      setPrevious(current.src);
      setActive(next.src);
    }
  });

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(advance, 10000);
    return () => clearInterval(timer);
  }, [rotating]);

  return (
    <section className="hero">
      <div className="slides">
        {photos.map((photo, i) => {
          const visible = i === index;
          if (!visible && (reduced || (photo !== next && photo.src !== previous))) return null;
          return <Image key={photo.src} fill sizes="100vw" src={photo.src}
            alt={visible ? photo.alt : ""} className={visible ? "active" : photo.src === previous ? "previous" : ""}
            preload={visible && !active}
            onLoad={() => setReady(list => list.includes(photo.src) ? list : [...list, photo.src])}
            onError={() => setFailed(list => [...list, photo.src])} />;
        })}
      </div>
      <h1>Ismael Dan Lele<br /><em>Architectes</em></h1>
      <Link className="appointment" href={`/${locale}/contact`}>
        {fr ? "Prendre rendez-vous" : "Book a viewing"} <span aria-hidden="true">↗</span>
      </Link>
      <div className="caption">
        <a href="#studio"><span aria-hidden="true">↓</span>{fr ? "Découvrir" : "Explore"}</a>
        <small>{current.title}</small>
        {photos.length > 1 && !reduced && <button type="button" onClick={() => setPaused(!paused)}
          aria-label={paused ? (fr ? "Reprendre le diaporama" : "Resume slideshow") :
            (fr ? "Suspendre le diaporama" : "Pause slideshow")}>{paused ? "▶" : "Ⅱ"}</button>}
      </div>
    </section>
  );
}
