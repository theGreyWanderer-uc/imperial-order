import { useId, type ComponentProps, type ReactNode } from "react";
import type { IcisState, IcisStyle } from "./icis-tokens";
import { clamp, cx } from "./icis-utils";
import "./icis.css";

/**
 * Segmented bar meter in a metal housing. Optional thresholds switch
 * it to caution/critical; an explicit `state` overrides them.
 */
export function IcisMeter({
  label,
  value,
  min = 0,
  max = 100,
  segments = 12,
  caution,
  critical,
  state,
  unit = "%",
  formatValue,
  className,
  ...props
}: Omit<ComponentProps<"div">, "style" | "role"> & {
  label: ReactNode;
  value: number;
  min?: number;
  max?: number;
  segments?: number;
  /** Value at or above which the meter shows caution. */
  caution?: number;
  /** Value at or above which the meter shows critical. */
  critical?: number;
  state?: IcisState;
  unit?: string;
  formatValue?: (value: number) => string;
  style?: IcisStyle;
}) {
  const labelId = useId();
  const bounded = clamp(value, min, max);
  const ratio = max === min ? 0 : (bounded - min) / (max - min);
  const lit = Math.round(ratio * segments);
  const derived: IcisState =
    state ??
    (critical !== undefined && bounded >= critical
      ? "critical"
      : caution !== undefined && bounded >= caution
        ? "caution"
        : "nominal");
  const shown = `${formatValue ? formatValue(bounded) : Math.round(bounded)}${unit}`;

  return (
    <div
      {...props}
      className={cx("icis-meter", className)}
      data-state={derived}
    >
      <div className="icis-meter__head">
        <span className="icis-legend" id={labelId}>
          {label}
        </span>
        <span className="icis-meter__value" aria-hidden="true">
          {shown}
        </span>
      </div>
      <div
        className="icis-meter__bar"
        role="meter"
        aria-labelledby={labelId}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={bounded}
        aria-valuetext={derived === "nominal" ? shown : `${shown}, ${derived}`}
      >
        {Array.from({ length: segments }, (_, index) => (
          <span
            key={index}
            className="icis-meter__segment"
            data-on={index < lit || undefined}
          />
        ))}
      </div>
    </div>
  );
}
