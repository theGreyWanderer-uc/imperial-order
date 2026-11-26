"use client";

import { useId, type ComponentProps, type ReactNode } from "react";
import type { IcisStyle } from "./icis-tokens";
import { cx } from "./icis-utils";
import "./icis.css";

/** Labelled text field on a black recess, with linked description and error. */
export function IcisInput({
  label,
  description,
  error,
  id,
  className,
  style,
  ...props
}: Omit<ComponentProps<"input">, "style"> & {
  label: ReactNode;
  description?: ReactNode;
  /** Error message; marks the input invalid when present. */
  error?: ReactNode;
  style?: IcisStyle;
}) {
  const generated = useId();
  const inputId = id ?? `${generated}-input`;
  const descriptionId = description ? `${generated}-description` : undefined;
  const errorId = error ? `${generated}-error` : undefined;
  const describedBy =
    [descriptionId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cx("icis-field", className)} style={style}>
      <label className="icis-legend" htmlFor={inputId}>
        {label}
      </label>
      <input
        {...props}
        id={inputId}
        className="icis-field__input"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
      />
      {description ? (
        <p id={descriptionId} className="icis-field__description">
          {description}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="icis-field__error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
