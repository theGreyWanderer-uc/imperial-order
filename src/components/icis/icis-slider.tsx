"use client";

import { useId, useState, type ComponentProps, type ReactNode } from "react";
import type { IcisStyle } from "./icis-tokens";
import { cx } from "./icis-utils";
import "./icis.css";

/**
 * Native range input dressed as a throttle rail with a ridged grip.
 * Works controlled (`value` + `onChange`) or uncontrolled (`defaultValue`).
 */
export function IcisSlider({
  label,
  description,
  unit,
  orientation = "vertical",
  formatValue = (value) => String(value),
  min = 0,
  max = 100,
  value,
  defaultValue,
  onChange,
  id,
  className,
  style,
  ...props
}: Omit<
  ComponentProps<"input">,
  "type" | "style" | "value" | "defaultValue" | "min" | "max"
> & {
  label: ReactNode;
  description?: ReactNode;
  unit?: string;
  orientation?: "vertical" | "horizontal";
  formatValue?: (value: number) => string;
  min?: number;
  max?: number;
  value?: number;
  defaultValue?: number;
  style?: IcisStyle;
}) {
  const generated = useId();
  const inputId = id ?? `${generated}-input`;
  const descriptionId = description ? `${generated}-description` : undefined;
  const [internal, setInternal] = useState(defaultValue ?? min);
  const current = value ?? internal;
  const shown = `${formatValue(current)}${unit ? ` ${unit}` : ""}`;

  return (
    <div
      className={cx("icis-slider", className)}
      data-orientation={orientation}
      style={style}
    >
      <label className="icis-engraved" htmlFor={inputId}>
        {label}
      </label>
      <div className="icis-slider__track">
        <input
          {...props}
          id={inputId}
          type="range"
          min={min}
          max={max}
          value={current}
          aria-valuetext={shown}
          aria-describedby={descriptionId}
          aria-orientation={orientation}
          className="icis-slider__input"
          onChange={(event) => {
            if (value === undefined) setInternal(Number(event.target.value));
            onChange?.(event);
          }}
        />
      </div>
      <span className="icis-slider__value" aria-hidden="true">
        {shown}
      </span>
      {description ? (
        <span id={descriptionId} className="icis-slider__description">
          {description}
        </span>
      ) : null}
    </div>
  );
}
