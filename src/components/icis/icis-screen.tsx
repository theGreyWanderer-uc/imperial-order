import type { ComponentProps } from "react";
import type { IcisStyle } from "./icis-tokens";
import { cx } from "./icis-utils";
import "./icis.css";

/** Rounded CRT recess for vector traces and monospace data. */
export function IcisScreen({
  scanlines = false,
  glow = true,
  className,
  ...props
}: Omit<ComponentProps<"div">, "style"> & {
  /** Faint horizontal raster overlay. Purely decorative. */
  scanlines?: boolean;
  /** Soft phosphor bloom on text and SVG traces. */
  glow?: boolean;
  style?: IcisStyle;
}) {
  return (
    <div
      {...props}
      className={cx("icis-screen", className)}
      data-scanlines={scanlines || undefined}
      data-glow={glow || undefined}
    />
  );
}
