"use client";

import { useState } from "react";
import { IcisAlert } from "./icis-alert";
import { IcisBezel, IcisPlate } from "./icis-bezel";
import { IcisButton } from "./icis-button";
import { IcisGlyphText } from "./icis-glyph-text";
import { IcisIndicator, IcisLampStrip } from "./icis-indicator";
import { IcisMeter } from "./icis-meter";
import { IcisReadout } from "./icis-readout";
import {
  IcisScope,
  type IcisScopeShape,
  type IcisScopeMarker,
} from "./icis-scope";
import { IcisScreen } from "./icis-screen";
import { IcisSlider } from "./icis-slider";
import { IcisSwitch } from "./icis-switch";
import "./icis.css";

const circuits = [
  { id: "nav", label: "Nav", draw: 15 },
  { id: "sensors", label: "Sensors", draw: 15 },
  { id: "comms", label: "Comms", draw: 10 },
  { id: "tractor", label: "Tractor", draw: 30 },
] as const;
type CircuitId = (typeof circuits)[number]["id"];

const SHIELD_DRAW = 10;
const THRUST_DRAW = 0.3;
const VESSEL = { x: 34, y: 48 } as const;
const TARGET = { x: 74, y: 20 } as const;
const ALIGN_TOLERANCE = 10;

/** Compass bearing in degrees (0 = up, clockwise) from a to b. */
export function bearingBetween(
  a: { x: number; y: number },
  b: { x: number; y: number },
): number {
  const degrees = (Math.atan2(b.x - a.x, a.y - b.y) * 180) / Math.PI;
  return (degrees + 360) % 360;
}

/** Smallest absolute angle between two compass headings. */
export function headingError(heading: number, bearing: number): number {
  const diff = Math.abs(heading - bearing) % 360;
  return diff > 180 ? 360 - diff : diff;
}

export type IcisConsoleState = {
  reactor: number;
  thrust: number;
  heading: number;
  circuits: Record<CircuitId, boolean>;
  shieldFore: boolean;
  shieldAft: boolean;
  alarm: boolean;
  lockdown: boolean;
  authorized: boolean;
  locked: boolean;
};

/** Total power draw for a console state, in percent of rated reactor output. */
export function powerDraw(state: IcisConsoleState): number {
  const circuitDraw = circuits.reduce(
    (sum, circuit) => sum + (state.circuits[circuit.id] ? circuit.draw : 0),
    0,
  );
  const shields =
    (state.shieldFore ? SHIELD_DRAW : 0) + (state.shieldAft ? SHIELD_DRAW : 0);
  return Math.round(circuitDraw + shields + state.thrust * THRUST_DRAW);
}

/** First reason a tractor lock is refused, or null when it may engage. */
export function lockBlocker(state: IcisConsoleState): string | null {
  if (!state.authorized) return "Command key required";
  if (!state.circuits.sensors) return "Sensors offline — no target track";
  if (!state.circuits.tractor) return "Tractor circuit unpowered";
  if (powerDraw(state) > state.reactor)
    return "Power deficit — raise reactor output";
  const error = headingError(state.heading, bearingBetween(VESSEL, TARGET));
  if (error > ALIGN_TOLERANCE) return `Off vector by ${Math.round(error)}°`;
  return null;
}

/**
 * Sector control console: circuit rockers, command key, heading keys,
 * tractor lock, throttle rails, shield/alarm lamps and a vector plot.
 * All state is local; nothing persists across a refresh.
 */
export function IcisControlConsole({
  designation = "Sector control",
  initialReactor = 100,
  initialThrust = 30,
  initialHeading = 0,
}: {
  designation?: string;
  initialReactor?: number;
  initialThrust?: number;
  initialHeading?: number;
}) {
  const [state, setState] = useState<IcisConsoleState>({
    reactor: initialReactor,
    thrust: initialThrust,
    heading: initialHeading,
    circuits: { nav: true, sensors: true, comms: true, tractor: false },
    shieldFore: true,
    shieldAft: false,
    alarm: false,
    lockdown: false,
    authorized: false,
    locked: false,
  });
  const [message, setMessage] = useState("Console ready. Insert command key.");

  const update = (patch: Partial<IcisConsoleState>) =>
    setState((previous) => {
      const next = { ...previous, ...patch };
      // A lock cannot survive losing sensors, tractor power or authority.
      if (
        next.locked &&
        (!next.circuits.sensors || !next.circuits.tractor || !next.authorized)
      ) {
        next.locked = false;
      }
      return next;
    });

  const draw = powerDraw(state);
  const deficit = draw > state.reactor;
  const load =
    state.reactor === 0 ? (draw > 0 ? 100 : 0) : (draw / state.reactor) * 100;
  const bearing = bearingBetween(VESSEL, TARGET);
  const error = headingError(state.heading, bearing);
  const aligned = error <= ALIGN_TOLERANCE;
  const range = Math.hypot(TARGET.x - VESSEL.x, TARGET.y - VESSEL.y) * 1.8;
  const velocity = Math.round(state.thrust * 0.9);

  const steer = (delta: number) => {
    if (!state.circuits.nav) {
      setMessage("Helm refused: navigation circuit unpowered.");
      return;
    }
    const heading = (state.heading + delta + 360) % 360;
    update({ heading });
    setMessage(`Heading ${String(heading).padStart(3, "0")}°.`);
  };

  const toggleLock = () => {
    if (state.locked) {
      if (state.lockdown) {
        setMessage("Release inhibited: bay sealed.");
        return;
      }
      update({ locked: false });
      setMessage("Tractor released.");
      return;
    }
    const blocker = lockBlocker(state);
    if (blocker) {
      setMessage(`Lock refused: ${blocker}.`);
      return;
    }
    update({ locked: true });
    setMessage(`Tractor lock engaged at ${range.toFixed(1)} km.`);
  };

  // Trajectory: thrust sets length; a gentle drift bends it toward the well.
  const angle = ((state.heading - 90) * Math.PI) / 180;
  const length = 12 + state.thrust * 0.75;
  const drift = angle + 0.35;
  const control = {
    x: VESSEL.x + Math.cos(angle) * length * 0.55,
    y: VESSEL.y + Math.sin(angle) * length * 0.55,
  };
  const end = {
    x: VESSEL.x + Math.cos(drift) * length,
    y: VESSEL.y + Math.sin(drift) * length,
  };
  const shapes: IcisScopeShape[] = [
    { kind: "circle", cx: 20, cy: 58, r: 11 },
    {
      kind: "path",
      d: "M64 10 a15 7 0 1 0 30 0 a15 7 0 1 0 -30 0",
      tone: "dim",
    },
    {
      kind: "path",
      d: `M${VESSEL.x} ${VESSEL.y} Q${control.x.toFixed(1)} ${control.y.toFixed(1)} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`,
      tone: state.circuits.nav ? "strong" : "dim",
      dashed: !state.circuits.nav,
    },
  ];
  if (state.locked) {
    shapes.push({
      kind: "line",
      x1: VESSEL.x,
      y1: VESSEL.y,
      x2: TARGET.x,
      y2: TARGET.y,
      dashed: true,
    });
  }
  const markers: IcisScopeMarker[] = [
    { kind: "vessel", x: VESSEL.x, y: VESSEL.y, angle: state.heading - 90 },
  ];
  if (state.circuits.sensors) {
    markers.push({
      kind: "target",
      x: TARGET.x,
      y: TARGET.y,
      label: state.locked ? "Locked" : "Contact",
    });
  }

  return (
    <IcisBezel
      className="icis-console"
      title={designation}
      chamfer="lg"
      screws
      aside={<IcisGlyphText script="aurebesh" text={designation} caption />}
    >
      {state.alarm ? (
        <IcisAlert severity="critical" title="General alarm">
          All sections report to stations. Alarm raised from this console.
        </IcisAlert>
      ) : null}

      <div className="icis-console__grid">
        <IcisPlate variant="metal" className="icis-console__circuits">
          <p className="icis-engraved">Circuits</p>
          <div className="icis-console__row">
            {circuits.map((circuit) => (
              <IcisSwitch
                key={circuit.id}
                label={circuit.label}
                checked={state.circuits[circuit.id]}
                onChange={(event) => {
                  update({
                    circuits: {
                      ...state.circuits,
                      [circuit.id]: event.target.checked,
                    },
                  });
                  setMessage(
                    `${circuit.label} circuit ${event.target.checked ? "energised" : "isolated"}.`,
                  );
                }}
              />
            ))}
            <IcisButton
              variant="lamp"
              lamp="yellow"
              className="icis-console__key"
              pressed={state.authorized}
              onClick={() => {
                update({ authorized: !state.authorized });
                setMessage(
                  state.authorized
                    ? "Command key withdrawn."
                    : "Command key accepted.",
                );
              }}
            >
              Key
            </IcisButton>
          </div>
        </IcisPlate>

        <div
          className="icis-console__hex"
          role="group"
          aria-label="Helm and tractor"
        >
          <IcisButton
            shape="hex"
            variant="lamp"
            lamp="white"
            onClick={() => steer(-15)}
          >
            Port
          </IcisButton>
          <IcisButton
            shape="hex"
            variant="lamp"
            lamp="white"
            onClick={() => steer(15)}
          >
            Stbd
          </IcisButton>
          <IcisButton
            shape="hex"
            variant="lamp"
            lamp="red"
            pressed={state.locked}
            onClick={toggleLock}
          >
            Lock
          </IcisButton>
        </div>

        <IcisScreen className="icis-console__screen" scanlines>
          <IcisScope
            label="Sector plot"
            description={`Vessel heading ${state.heading} degrees. ${
              state.circuits.sensors
                ? `Contact bearing ${Math.round(bearing)} degrees, ${state.locked ? "locked" : "not locked"}.`
                : "No sensor contact."
            }`}
            shapes={shapes}
            markers={markers}
          />
          <div className="icis-console__screen-foot">
            <IcisIndicator
              state={
                state.circuits.nav
                  ? aligned
                    ? "nominal"
                    : "caution"
                  : "offline"
              }
            >
              {aligned
                ? "On vector"
                : `Bearing ${String(Math.round(bearing)).padStart(3, "0")}°`}
            </IcisIndicator>
            <IcisLampStrip
              label="Systems energised"
              lamps={[
                ...circuits.map((circuit) => state.circuits[circuit.id]),
                state.shieldFore,
                state.shieldAft,
              ]}
            />
          </div>
        </IcisScreen>

        <IcisPlate variant="metal" className="icis-console__rails">
          <IcisSlider
            label="Reactor"
            unit="%"
            value={state.reactor}
            onChange={(event) =>
              update({ reactor: Number(event.target.value) })
            }
          />
          <IcisSlider
            label="Thrust"
            unit="%"
            value={state.thrust}
            onChange={(event) => update({ thrust: Number(event.target.value) })}
          />
        </IcisPlate>

        <div
          className="icis-console__lamps"
          role="group"
          aria-label="Shields and alarms"
        >
          <IcisButton
            variant="lamp"
            lamp="blue"
            pressed={state.shieldFore}
            onClick={() => update({ shieldFore: !state.shieldFore })}
          >
            Fore
          </IcisButton>
          <IcisButton
            variant="lamp"
            lamp="blue"
            pressed={state.shieldAft}
            onClick={() => update({ shieldAft: !state.shieldAft })}
          >
            Aft
          </IcisButton>
          <IcisButton
            variant="lamp"
            lamp="red"
            pressed={state.alarm}
            onClick={() => update({ alarm: !state.alarm })}
          >
            Alarm
          </IcisButton>
          <IcisButton
            variant="lamp"
            lamp="red"
            pressed={state.lockdown}
            onClick={() => update({ lockdown: !state.lockdown })}
          >
            Seal bay
          </IcisButton>
        </div>

        <IcisPlate className="icis-console__data">
          <IcisReadout
            label="Heading"
            value={
              state.circuits.nav ? String(state.heading).padStart(3, "0") : null
            }
            unit="deg"
            face="numeric"
          />
          <IcisReadout
            label="Velocity"
            value={velocity}
            unit="MGLT"
            face="numeric"
          />
          <IcisReadout
            label="Contact range"
            value={state.circuits.sensors ? range : null}
            precision={1}
            unit="km"
          />
          <IcisMeter
            label="Power load"
            value={Math.min(load, 100)}
            caution={85}
            {...(deficit ? { state: "critical" as const } : {})}
            formatValue={() => `${draw}/${state.reactor}`}
            unit=""
          />
        </IcisPlate>
      </div>

      <p className="icis-console__status" role="status">
        {message}
      </p>
    </IcisBezel>
  );
}
