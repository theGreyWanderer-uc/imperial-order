import type { ComponentProps, ReactNode } from "react";
import type { IcisStyle } from "./icis-tokens";
import { cx } from "./icis-utils";
import "./icis.css";

type HeadingLevel = 2 | 3 | 4 | 5 | 6;

/**
 * Chamfered gunmetal housing — the outermost panel shape. Renders a
 * `section` labelled by its engraved title when one is given.
 */
export function IcisBezel({
  title,
  headingLevel = 2,
  aside,
  chamfer = "md",
  screws = false,
  className,
  children,
  ...props
}: Omit<ComponentProps<"section">, "title" | "style"> & {
  /** Engraved panel title. */
  title?: ReactNode;
  headingLevel?: HeadingLevel;
  /** Content placed opposite the title, such as a status indicator. */
  aside?: ReactNode;
  chamfer?: "sm" | "md" | "lg";
  /** Decorative corner screws. */
  screws?: boolean;
  style?: IcisStyle;
}) {
  const Heading = `h${headingLevel}` as const;
  return (
    <section
      {...props}
      className={cx("icis-bezel", className)}
      data-chamfer={chamfer}
    >
      {screws ? (
        <>
          <span className="icis-bezel__screw" aria-hidden="true" />
          <span className="icis-bezel__screw" aria-hidden="true" />
          <span className="icis-bezel__screw" aria-hidden="true" />
          <span className="icis-bezel__screw" aria-hidden="true" />
        </>
      ) : null}
      {title || aside ? (
        <header className="icis-bezel__header">
          {title ? <Heading className="icis-engraved">{title}</Heading> : null}
          {aside}
        </header>
      ) : null}
      {children}
    </section>
  );
}

/**
 * Sub-panel inside a bezel: a recessed black plate (default) or a
 * raised metal housing for controls.
 */
export function IcisPlate({
  variant = "recess",
  className,
  ...props
}: Omit<ComponentProps<"div">, "style"> & {
  variant?: "recess" | "metal";
  style?: IcisStyle;
}) {
  return (
    <div
      {...props}
      className={cx("icis-plate", className)}
      data-variant={variant}
    />
  );
}
