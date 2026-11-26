import type { ComponentProps } from "react";
import type { IcisLamp, IcisStyle } from "./icis-tokens";
import { cx } from "./icis-utils";
import "./icis.css";

/**
 * Native button in three hardware styles:
 * - `plate`: metal key on a bezel
 * - `lamp`: knurled coloured key; pass `pressed` to make it a lit/unlit toggle
 * - `trace`: outlined softkey for use on a screen
 */
export function IcisButton({
  variant = "plate",
  lamp = "white",
  shape = "rect",
  pressed,
  type = "button",
  className,
  ...props
}: Omit<ComponentProps<"button">, "style" | "aria-pressed"> & {
  variant?: "plate" | "lamp" | "trace";
  lamp?: IcisLamp;
  shape?: "rect" | "hex";
  /** Makes the button a toggle and exposes `aria-pressed`. */
  pressed?: boolean;
  style?: IcisStyle;
}) {
  return (
    <button
      {...props}
      type={type}
      aria-pressed={pressed}
      className={cx("icis-button", className)}
      data-variant={variant}
      data-lamp={lamp}
      data-shape={shape}
    />
  );
}
