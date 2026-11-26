"use client";

import Link from "next/link";
import { useState } from "react";
import { IcisButton, IcisIndicator } from "@/components/icis";

type Headline = { slug: string; title: string };

/** "Breaking news" strip from the live header. Steps manually; never auto-advances. */
export function Ticker({ headlines }: { headlines: readonly Headline[] }) {
  const [index, setIndex] = useState(0);
  const current = headlines[index];
  if (!current) return null;
  const step = (delta: number) =>
    setIndex((i) => (i + delta + headlines.length) % headlines.length);

  return (
    <div className="io-ticker" role="region" aria-label="Breaking news">
      <span className="io-ticker__label">
        <IcisIndicator state="critical">Breaking</IcisIndicator>
      </span>
      <Link
        className="io-ticker__headline"
        href={`/${current.slug}/`}
        aria-live="polite"
      >
        {current.title}
      </Link>
      <span className="io-ticker__count" aria-hidden="true">
        {index + 1}/{headlines.length}
      </span>
      <div className="io-ticker__controls">
        <IcisButton
          variant="trace"
          aria-label="Previous headline"
          onClick={() => step(-1)}
        >
          ◄
        </IcisButton>
        <IcisButton
          variant="trace"
          aria-label="Next headline"
          onClick={() => step(1)}
        >
          ►
        </IcisButton>
      </div>
    </div>
  );
}
