import type { ComponentProps } from "react";
import type { IcisScript, IcisStyle } from "./icis-tokens";
import { cx } from "./icis-utils";
import "./icis.css";

/**
 * Text set in an optional display script (Aurebesh, Droidobesh, targeting
 * digits or panel symbols). The underlying characters are unchanged, so
 * copy/paste and screen readers get the real text.
 *
 * `symbols` maps letters to pictograms; those glyphs are hidden from
 * assistive technology and `label` is announced instead.
 *
 * Faces are registered by the host app (docs/FONTS.md). Without them the
 * text falls back to the mono stack and stays readable.
 */
export function IcisGlyphText({
  script = "aurebesh",
  text,
  caption = false,
  label,
  className,
  ...props
}: Omit<ComponentProps<"span">, "style" | "children"> & {
  script?: IcisScript;
  text: string;
  /** Show a small plain-text translation beneath the glyphs. */
  caption?: boolean;
  /** Accessible text for `symbols`; required there because the glyphs are pictograms. */
  label?: string;
  style?: IcisStyle;
}) {
  const pictographic = script === "symbols";
  return (
    <span
      {...props}
      className={cx("icis-glyph", className)}
      data-script={script}
    >
      <span
        className="icis-glyph__text"
        aria-hidden={pictographic || undefined}
      >
        {text}
      </span>
      {pictographic && label ? (
        <span className="icis-sr-only">{label}</span>
      ) : null}
      {caption && !pictographic ? (
        <span className="icis-glyph__caption" aria-hidden="true">
          {text}
        </span>
      ) : null}
    </span>
  );
}
