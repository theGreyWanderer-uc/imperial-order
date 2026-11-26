import type { ComponentProps, ReactNode } from "react";
import type { IcisState, IcisStyle } from "./icis-tokens";
import { cx } from "./icis-utils";
import "./icis.css";

/**
 * Labelled value with unit and data quality. An `offline` readout shows
 * "No reading" instead of inventing a number; `stale` keeps the last
 * value and flags it.
 */
export function IcisReadout({
  label,
  value,
  unit,
  state = "nominal",
  precision,
  face = "mono",
  className,
  ...props
}: Omit<ComponentProps<"div">, "style"> & {
  label: ReactNode;
  value: number | string | null | undefined;
  unit?: string;
  state?: IcisState;
  /** Fixed decimal places for numeric values. */
  precision?: number;
  /** `numeric` uses the optional targeting-computer digit face. */
  face?: "mono" | "numeric";
  style?: IcisStyle;
}) {
  const missing = state === "offline" || value === null || value === undefined;
  const text =
    typeof value === "number" && precision !== undefined
      ? value.toFixed(precision)
      : String(value ?? "");

  return (
    <div
      {...props}
      className={cx("icis-readout", className)}
      data-state={missing ? "offline" : state}
      data-face={face}
    >
      <span className="icis-legend">{label}</span>
      <span className="icis-readout__value">
        {missing ? (
          <span>No reading</span>
        ) : (
          <>
            <span className="icis-readout__number">{text}</span>
            {unit ? <span className="icis-readout__unit">{unit}</span> : null}
            {state !== "nominal" ? (
              <span className="icis-readout__flag">{state}</span>
            ) : null}
          </>
        )}
      </span>
    </div>
  );
}
