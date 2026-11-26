import type { ComponentProps } from "react";
import type { IcisStyle, IcisTheme } from "./icis-tokens";
import { cx } from "./icis-utils";
import "./icis.css";

export { icisThemeOptions, icisThemes, type IcisTheme } from "./icis-tokens";

/**
 * Scopes an ICIS theme to a subtree. Providers can nest: each one
 * redefines the full token set, so inner surfaces never inherit colours.
 */
export function IcisThemeProvider({
  theme = "imperial",
  className,
  ...props
}: Omit<ComponentProps<"div">, "style"> & {
  theme?: IcisTheme;
  style?: IcisStyle;
}) {
  return (
    <div {...props} className={cx("icis", className)} data-icis-theme={theme} />
  );
}
