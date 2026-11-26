"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import {
  IcisBezel,
  IcisGlyphText,
  IcisIndicator,
  IcisPlate,
  IcisReadout,
} from "@/components/icis";
import { ThemeSelect } from "./theme";

const FOUNDED = 1997;

const subscribeSeconds = (tick: () => void) => {
  const timer = setInterval(tick, 1000);
  return () => clearInterval(timer);
};

/** Real local time. The server snapshot is null, so the readout says "No reading" until the browser takes over. */
function useClock(): Date | null {
  const seconds = useSyncExternalStore(
    subscribeSeconds,
    () => Math.floor(Date.now() / 1000),
    () => null,
  );
  return seconds === null ? null : new Date(seconds * 1000);
}

export function Masthead({
  title,
  tagline,
}: {
  title: string;
  tagline: string;
}) {
  const now = useClock();
  return (
    <IcisBezel className="io-masthead" chamfer="lg" screws>
      <div className="io-masthead__grid">
        <Link href="/" className="io-brand">
          <IcisGlyphText script="aurebesh" text={title} />
          <span className="io-brand__title">{title}</span>
          <span className="io-brand__motto">{tagline}</span>
        </Link>
        <IcisPlate className="io-status">
          <IcisIndicator>Holonet node connected</IcisIndicator>
          <IcisReadout
            label="Coruscant time"
            value={
              now ? now.toLocaleTimeString("en-GB", { hour12: false }) : null
            }
            face="numeric"
          />
          <IcisReadout
            label="In service"
            value={now ? now.getFullYear() - FOUNDED : null}
            unit="years"
          />
          <ThemeSelect />
        </IcisPlate>
      </div>
    </IcisBezel>
  );
}
