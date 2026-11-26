import type { ComponentProps, ReactNode } from "react";
import type { IcisStyle } from "./icis-tokens";
import { cx } from "./icis-utils";
import "./icis.css";

/**
 * Inline notice with a hazard stripe. `critical` uses `role="alert"`
 * (announced immediately); the others use `role="status"`.
 */
export function IcisAlert({
  severity = "notice",
  title,
  children,
  className,
  ...props
}: Omit<ComponentProps<"div">, "style" | "title" | "role"> & {
  severity?: "notice" | "caution" | "critical";
  title: ReactNode;
  style?: IcisStyle;
}) {
  return (
    <div
      {...props}
      role={severity === "critical" ? "alert" : "status"}
      className={cx("icis-alert", className)}
      data-severity={severity}
    >
      <p className="icis-alert__title">{title}</p>
      {children ? <div className="icis-alert__body">{children}</div> : null}
    </div>
  );
}
