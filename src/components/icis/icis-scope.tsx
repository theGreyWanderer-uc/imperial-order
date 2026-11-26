import { useId, type ComponentProps } from "react";
import type { IcisStyle } from "./icis-tokens";
import { cx } from "./icis-utils";
import "./icis.css";

/** Plot coordinates use a fixed 100 × 75 (4:3) space, origin top-left. */
export const ICIS_SCOPE_WIDTH = 100;
export const ICIS_SCOPE_HEIGHT = 75;

type TraceStyle = {
  tone?: "normal" | "dim" | "strong" | "critical";
  dashed?: boolean;
};

export type IcisScopeShape =
  | ({ kind: "path"; d: string } & TraceStyle)
  | ({ kind: "circle"; cx: number; cy: number; r: number } & TraceStyle)
  | ({
      kind: "line";
      x1: number;
      y1: number;
      x2: number;
      y2: number;
    } & TraceStyle)
  | ({
      kind: "polyline";
      points: ReadonlyArray<readonly [number, number]>;
    } & TraceStyle);

export type IcisScopeMarker = {
  x: number;
  y: number;
  kind: "target" | "vessel" | "dot";
  /** Short on-screen tag. */
  label?: string;
  /** Vessel heading in degrees, 0 = pointing right. */
  angle?: number;
};

function Shape({ shape }: { shape: IcisScopeShape }) {
  const common = {
    className: "icis-scope__trace",
    "data-tone": shape.tone ?? "normal",
    "data-dashed": shape.dashed || undefined,
  };
  switch (shape.kind) {
    case "path":
      return <path {...common} d={shape.d} />;
    case "circle":
      return <circle {...common} cx={shape.cx} cy={shape.cy} r={shape.r} />;
    case "line":
      return (
        <line
          {...common}
          x1={shape.x1}
          y1={shape.y1}
          x2={shape.x2}
          y2={shape.y2}
        />
      );
    case "polyline":
      return (
        <polyline
          {...common}
          points={shape.points.map(([x, y]) => `${x},${y}`).join(" ")}
        />
      );
  }
}

function Marker({ marker }: { marker: IcisScopeMarker }) {
  const { x, y } = marker;
  return (
    <g>
      {marker.kind === "target" ? (
        <>
          <circle className="icis-scope__trace" cx={x} cy={y} r={3} />
          <line
            className="icis-scope__trace"
            x1={x - 6}
            y1={y}
            x2={x - 3.5}
            y2={y}
          />
          <line
            className="icis-scope__trace"
            x1={x + 3.5}
            y1={y}
            x2={x + 6}
            y2={y}
          />
          <line
            className="icis-scope__trace"
            x1={x}
            y1={y - 6}
            x2={x}
            y2={y - 3.5}
          />
          <line
            className="icis-scope__trace"
            x1={x}
            y1={y + 3.5}
            x2={x}
            y2={y + 6}
          />
        </>
      ) : marker.kind === "vessel" ? (
        <g transform={`rotate(${marker.angle ?? 0} ${x} ${y})`}>
          <path
            className="icis-scope__fill"
            d={`M${x + 3} ${y} L${x - 4} ${y - 2.2} L${x - 4} ${y + 2.2} Z`}
          />
          <line
            className="icis-scope__trace"
            x1={x + 4.5}
            y1={y - 3}
            x2={x + 4.5}
            y2={y + 3}
          />
        </g>
      ) : (
        <circle className="icis-scope__fill" cx={x} cy={y} r={1.2} />
      )}
      {marker.label ? (
        <text className="icis-scope__label" x={x + 5} y={y - 4}>
          {marker.label}
        </text>
      ) : null}
    </g>
  );
}

/**
 * Vector plot for a screen: optional grid frame, radar rings, crosshair
 * and sweep, plus caller-supplied traces and markers. Exposed as one
 * labelled image; put the data it shows in readouts as well.
 */
export function IcisScope({
  label,
  description,
  grid = { columns: 3, rows: 3 },
  rings = 0,
  crosshair = false,
  sweep = false,
  shapes = [],
  markers = [],
  className,
  ...props
}: Omit<ComponentProps<"svg">, "style" | "role" | "children"> & {
  /** Accessible name of the plot. */
  label: string;
  /** Longer text alternative describing what the plot shows. */
  description?: string;
  grid?: { columns: number; rows: number } | false;
  /** Concentric range rings about the centre. */
  rings?: number;
  crosshair?: boolean;
  /** Rotating radar sweep. Stops under reduced motion. */
  sweep?: boolean;
  shapes?: readonly IcisScopeShape[];
  markers?: readonly IcisScopeMarker[];
  style?: IcisStyle;
}) {
  const id = useId();
  const W = ICIS_SCOPE_WIDTH;
  const H = ICIS_SCOPE_HEIGHT;
  const cx0 = W / 2;
  const cy0 = H / 2;
  const radius = H / 2 - 2;

  return (
    <svg
      {...props}
      className={cx("icis-scope", className)}
      viewBox={`-2 -2 ${W + 4} ${H + 4}`}
      role="img"
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-desc` : undefined}
    >
      <title id={`${id}-title`}>{label}</title>
      {description ? <desc id={`${id}-desc`}>{description}</desc> : null}

      {grid ? (
        <g>
          <rect className="icis-scope__grid" x={0} y={0} width={W} height={H} />
          {Array.from({ length: grid.columns - 1 }, (_, i) => {
            const x = ((i + 1) * W) / grid.columns;
            return (
              <line
                key={`c${i}`}
                className="icis-scope__grid"
                x1={x}
                y1={0}
                x2={x}
                y2={H}
              />
            );
          })}
          {Array.from({ length: grid.rows - 1 }, (_, i) => {
            const y = ((i + 1) * H) / grid.rows;
            return (
              <line
                key={`r${i}`}
                className="icis-scope__grid"
                x1={0}
                y1={y}
                x2={W}
                y2={y}
              />
            );
          })}
        </g>
      ) : null}

      {Array.from({ length: rings }, (_, i) => (
        <circle
          key={`ring${i}`}
          className="icis-scope__grid"
          data-dim={i < rings - 1 || undefined}
          cx={cx0}
          cy={cy0}
          r={(radius * (i + 1)) / rings}
        />
      ))}

      {crosshair ? (
        <g>
          <line
            className="icis-scope__grid"
            x1={cx0 - radius - 4}
            y1={cy0}
            x2={cx0 + radius + 4}
            y2={cy0}
          />
          <line
            className="icis-scope__grid"
            x1={cx0}
            y1={cy0 - radius - 2}
            x2={cx0}
            y2={cy0 + radius + 2}
          />
        </g>
      ) : null}

      {sweep ? (
        <g
          className="icis-scope__sweep"
          style={{ transformOrigin: `${cx0}px ${cy0}px` }}
        >
          <line
            className="icis-scope__trace"
            data-tone="strong"
            x1={cx0}
            y1={cy0}
            x2={cx0 + radius}
            y2={cy0}
          />
          <path
            className="icis-scope__trace"
            data-tone="dim"
            d={`M${cx0} ${cy0} L${cx0 + radius} ${cy0} A${radius} ${radius} 0 0 0 ${cx0 + radius * Math.cos(-0.5)} ${cy0 + radius * Math.sin(-0.5)} Z`}
          />
        </g>
      ) : null}

      <clipPath id={`${id}-clip`}>
        <rect x={0} y={0} width={W} height={H} />
      </clipPath>
      <g clipPath={`url(#${id}-clip)`}>
        {shapes.map((shape, index) => (
          <Shape key={index} shape={shape} />
        ))}
        {markers.map((marker, index) => (
          <Marker key={index} marker={marker} />
        ))}
      </g>
    </svg>
  );
}
