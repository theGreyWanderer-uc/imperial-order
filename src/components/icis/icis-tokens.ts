import type { CSSProperties } from "react";

/**
 * Visual themes. Each one keeps the same Imperial hardware vocabulary
 * (bezels, recessed screens, tactile lamps) and changes only materials,
 * trace colour and frame finish, so switching never changes behaviour.
 * "minimal" flattens the frames: no chamfers, screws or brushed metal.
 */
export const icisThemeOptions = [
  {
    value: "imperial",
    label: "Imperial Standard",
    description: "Gunmetal bezels, bone-white vector traces, primary lamps.",
  },
  {
    value: "holo",
    label: "Imperial Holo",
    description: "Steel bezels with a blue holographic readout.",
  },
  {
    value: "alert",
    label: "Imperial Alert",
    description: "Darkened bezels and red traces for alert conditions.",
  },
  {
    value: "obsidian",
    label: "Obsidian Standard",
    description: "Black lacquer command-deck panels with dim bone traces.",
  },
  {
    value: "obsidian-holo",
    label: "Obsidian Holo",
    description: "Black lacquer panels with a blue holographic readout.",
  },
  {
    value: "obsidian-alert",
    label: "Obsidian Alert",
    description: "Black lacquer panels with red traces for alert conditions.",
  },
  {
    value: "minimal",
    label: "Minimal Standard",
    description:
      "Flat graphite panels with hairline edges and bone traces: no chamfers, screws or brushed metal.",
  },
  {
    value: "minimal-holo",
    label: "Minimal Holo",
    description: "Flat hairline panels with a blue holographic readout.",
  },
  {
    value: "minimal-alert",
    label: "Minimal Alert",
    description: "Flat hairline panels with red traces for alert conditions.",
  },
] as const;

export type IcisTheme = (typeof icisThemeOptions)[number]["value"];

export const icisThemes: readonly IcisTheme[] = icisThemeOptions.map(
  (option) => option.value,
);

export function isIcisTheme(value: unknown): value is IcisTheme {
  return (
    typeof value === "string" &&
    (icisThemes as readonly string[]).includes(value)
  );
}

/** Physical lamp colours. These name hardware, not meaning. */
export const icisLamps = ["red", "blue", "yellow", "white", "green"] as const;
export type IcisLamp = (typeof icisLamps)[number];

/** Data quality shared by readouts, indicators and meters. */
export const icisStates = [
  "nominal",
  "caution",
  "critical",
  "stale",
  "offline",
] as const;
export type IcisState = (typeof icisStates)[number];

/** Opt-in display scripts. Faces are supplied by the host app (see docs/FONTS.md). */
export const icisScripts = ["aurebesh", "droid", "numeric", "symbols"] as const;
export type IcisScript = (typeof icisScripts)[number];

/** Styles may set ICIS custom properties as well as ordinary CSS. */
export type IcisStyle = CSSProperties & Record<`--icis-${string}`, string>;
