"use client";

import Image from "next/image";
import { useState } from "react";
import type { Locale } from "./projects";

export function Photograph({ image, locale, lead, ratio }: {
  image?: { src: string; alt: string }; locale: Locale; lead?: boolean; ratio?: number;
}) {
  const [failed, setFailed] = useState("");
  return <div className={lead ? "frame lead" : "frame"} style={{ aspectRatio: ratio }}>
    {image && failed !== image.src ?
      <Image fill preload={lead} src={image.src} alt={image.alt}
        sizes={lead || (ratio && ratio >= 1) ? "90vw" : "(max-width: 760px) 90vw, 48vw"}
        onError={() => setFailed(image.src)} /> :
      <span>{locale === "fr" ? "Photographie indisponible" : "Photograph unavailable"}</span>}
  </div>;
}
