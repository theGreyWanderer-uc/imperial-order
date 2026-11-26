import type { ComponentProps, ReactNode } from "react";
import type { IcisState, IcisStyle } from "./icis-tokens";
import { cx } from "./icis-utils";
import "./icis.css";

/** Small square status lamp with a text label. Colour is never the only signal. */
export function IcisIndicator({
  state = "nominal",
  children,
  className,
  ...props
}: Omit<ComponentProps<"span">, "style"> & {
  state?: IcisState;
  children: ReactNode;
  style?: IcisStyle;
}) {
  return (
    <span
      {...props}
      className={cx("icis-indicator", className)}
      data-state={state}
    >
      <span className="icis-indicator__lamp" aria-hidden="true" />
      <span>{children}</span>
      <span className="icis-sr-only">: {state}</span>
    </span>
  );
}

/**
 * Row of small white lamps in a metal housing. Exposed to assistive
 * technology as one image summarising how many lamps are lit.
 */
export function IcisLampStrip({
  label,
  lamps,
  className,
  ...props
}: Omit<ComponentProps<"span">, "style" | "role"> & {
  label: string;
  lamps: readonly boolean[];
  style?: IcisStyle;
}) {
  const lit = lamps.filter(Boolean).length;
  return (
    <span
      {...props}
      role="img"
      aria-label={`${label}: ${lit} of ${lamps.length} lit`}
      className={cx("icis-strip", className)}
    >
      {lamps.map((on, index) => (
        <span
          key={index}
          className="icis-strip__lamp"
          data-on={on || undefined}
        />
      ))}
    </span>
  );
}
