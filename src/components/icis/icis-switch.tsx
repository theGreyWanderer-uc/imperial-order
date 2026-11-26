import type { ComponentProps, ReactNode } from "react";
import type { IcisStyle } from "./icis-tokens";
import { cx } from "./icis-utils";
import "./icis.css";

/**
 * Rocker switch with an indicator lamp. A native checkbox with
 * `role="switch"` keeps keyboard, form and screen-reader behaviour.
 */
export function IcisSwitch({
  label,
  className,
  style,
  ...props
}: Omit<ComponentProps<"input">, "type" | "role" | "style"> & {
  /** Visible engraved label; also the accessible name. */
  label: ReactNode;
  style?: IcisStyle;
}) {
  return (
    <label className={cx("icis-switch", className)} style={style}>
      <input
        {...props}
        type="checkbox"
        role="switch"
        className="icis-switch__input"
      />
      <span className="icis-switch__rocker" aria-hidden="true">
        <span className="icis-switch__paddle" />
        <span className="icis-switch__lamp" />
      </span>
      <span className="icis-engraved">{label}</span>
    </label>
  );
}
