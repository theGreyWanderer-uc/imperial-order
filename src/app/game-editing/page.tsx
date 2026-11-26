import type { Metadata } from "next";
import { Fragment } from "react";
import {
  IcisBezel,
  IcisIndicator,
  IcisPlate,
  IcisReadout,
} from "@/components/icis";
import { WithSidebar } from "@/components/site/parts";

/*
 * Hand-maintained page. It replaces the archived WordPress "Game Editing"
 * page (still in content/wordpress.json as the record of the original) and
 * is not touched by `npm run content:extract`.
 */

export const metadata: Metadata = {
  title: "Game Editing",
  description:
    "The Imperial Order's classic Star Wars mission and level editors, their current status, and the modern tools that replace them.",
};

type Link = { label: string; href?: string };

const modern = {
  yogeme: {
    label: "YOGEME",
    href: "https://github.com/MikeG621/YOGEME",
  },
  sed: { label: "SED", href: "https://github.com/smlu/SED" },
  zed: { label: "ZED" },
  platform: { label: "Platform" },
} satisfies Record<string, Link>;

type Status = {
  label: string;
  state: "stale" | "caution";
};
const legacyArchived: Status = { label: "Legacy, archived", state: "stale" };

type Tool = {
  name: string;
  version?: string;
  role: string;
  /** Description from the archived 2018 page. */
  original: string;
  /** Download count shown on the live site when it was archived. */
  downloads: number;
  status: Status;
  replacements: Link[];
};

const groups: { title: string; games: string; tools: Tool[] }[] = [
  {
    title: "Space combat",
    games: "TIE Fighter · X-Wing vs. TIE Fighter · X-Wing Alliance",
    tools: [
      {
        name: "TIE Fighter Workshop",
        role: "Mission editor",
        original:
          "The original and most powerful editor for TIE Fighter missions and battles.",
        downloads: 1776,
        status: legacyArchived,
        replacements: [modern.yogeme],
      },
      {
        name: "XvtED",
        version: "v1.1",
        role: "Mission editor",
        original:
          "A rich, powerful editor for X-Wing vs. TIE Fighter and Balance of Power.",
        downloads: 1100,
        status: legacyArchived,
        replacements: [modern.yogeme],
      },
      {
        name: "AlliED",
        version: "v1.573",
        role: "Mission editor",
        original: "The definitive, advanced editor for X-Wing Alliance.",
        downloads: 1311,
        status: legacyArchived,
        replacements: [modern.yogeme],
      },
      {
        name: "TIE2XvT",
        role: "Conversion utility",
        original:
          "A command-line utility that converts TIE Fighter missions to X-Wing vs. TIE Fighter. Over 90% of ships, commands and other elements carry across, so you don't start from scratch, though the XvT output still needs editing.",
        downloads: 928,
        status: { label: "Legacy conversion utility", state: "stale" },
        replacements: [modern.yogeme, modern.platform],
      },
    ],
  },
  {
    title: "Ground combat",
    games: "Jedi Knight: Dark Forces II · Mysteries of the Sith",
    tools: [
      {
        name: "JED",
        version: "0.95",
        role: "Level editor",
        original:
          "The one and only editor for Jedi Knight: Dark Forces II. Requires Jedi Knight or Mysteries of the Sith to build and edit levels.",
        downloads: 1079,
        status: { label: "Superseded by subsequent ports", state: "caution" },
        replacements: [modern.sed, modern.zed],
      },
    ],
  },
];

const allTools = groups.flatMap((group) => group.tools);
const totalDownloads = allTools.reduce((sum, tool) => sum + tool.downloads, 0);

function ToolLinks({ links }: { links: Link[] }) {
  return (
    <>
      {links.map((link, index) => (
        <Fragment key={link.label}>
          {index > 0 ? <span aria-hidden="true"> / </span> : null}
          {link.href ? (
            <a href={link.href} rel="noopener" className="io-ext">
              {link.label}
            </a>
          ) : (
            <span>{link.label}</span>
          )}
        </Fragment>
      ))}
    </>
  );
}

export default function GameEditingPage() {
  return (
    <WithSidebar>
      <IcisBezel title="Game editing" headingLevel={2}>
        <div className="io-ge">
          <header className="io-ge__head">
            <h1>Star Wars Game Editing Software</h1>
            <p>
              For two decades the Imperial Order built its battles, missions and
              levels with these editors. The originals are now legacy software;
              each one below shows what it did, how it stands today, and the
              modern tool to use instead.
            </p>
            <IcisPlate className="io-ge__stats">
              <IcisReadout label="Original tools" value={allTools.length} />
              <IcisReadout
                label="Archived downloads"
                value={totalDownloads.toLocaleString("en-US")}
              />
              <IcisReadout label="Modern replacements" value={2} />
            </IcisPlate>
          </header>

          <section aria-labelledby="ge-summary" className="io-ge__section">
            <h2 id="ge-summary">At a glance</h2>
            <div className="io-ge__table-wrap">
              <table className="io-ge__table">
                <thead>
                  <tr>
                    <th scope="col">Original software</th>
                    <th scope="col">Current status</th>
                    <th scope="col">Modern replacement</th>
                  </tr>
                </thead>
                <tbody>
                  {allTools.map((tool) => (
                    <tr key={tool.name}>
                      <th scope="row">
                        {tool.name}
                        {tool.version ? ` ${tool.version}` : ""}
                      </th>
                      <td>
                        <IcisIndicator state={tool.status.state}>
                          {tool.status.label}
                        </IcisIndicator>
                      </td>
                      <td>
                        <ToolLinks links={tool.replacements} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {groups.map((group) => (
            <section
              key={group.title}
              aria-labelledby={`ge-${group.title}`}
              className="io-ge__section"
            >
              <h2 id={`ge-${group.title}`}>
                {group.title}
                <span className="io-ge__games">{group.games}</span>
              </h2>
              <ul className="io-ge__tools">
                {group.tools.map((tool) => (
                  <li key={tool.name}>
                    <IcisPlate className="io-tool">
                      <div className="io-tool__head">
                        <h3>
                          {tool.name}
                          {tool.version ? (
                            <span className="io-tool__ver">{tool.version}</span>
                          ) : null}
                        </h3>
                        <span className="io-tool__role">{tool.role}</span>
                      </div>
                      <p>{tool.original}</p>
                      <dl className="io-tool__facts">
                        <div>
                          <dt>Status</dt>
                          <dd>
                            <IcisIndicator state={tool.status.state}>
                              {tool.status.label}
                            </IcisIndicator>
                          </dd>
                        </div>
                        <div>
                          <dt>Use instead</dt>
                          <dd className="io-tool__replace">
                            <ToolLinks links={tool.replacements} />
                          </dd>
                        </div>
                        <div>
                          <dt>Downloads (archived)</dt>
                          <dd className="io-tool__count">
                            {tool.downloads.toLocaleString("en-US")}
                          </dd>
                        </div>
                      </dl>
                    </IcisPlate>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section aria-labelledby="ge-modern" className="io-ge__section">
            <h2 id="ge-modern">Modern editors</h2>
            <div className="io-ge__modern">
              <IcisPlate className="io-tool">
                <div className="io-tool__head">
                  <h3>YOGEME</h3>
                  <span className="io-tool__role">Mission editor</span>
                </div>
                <p>
                  One maintained editor for the whole X-wing series: TIE
                  Fighter, X-Wing vs. TIE Fighter and X-Wing Alliance. It
                  replaces TIE Fighter Workshop, XvtED and AlliED, and covers
                  TIE2XvT&apos;s mission-conversion job.
                </p>
                <ul className="io-ge__links">
                  <li>
                    <a
                      href="https://github.com/MikeG621/YOGEME"
                      rel="noopener"
                      className="io-ext"
                    >
                      Source and releases (GitHub)
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://documentation.help/YOGEME/main.html"
                      rel="noopener"
                      className="io-ext"
                    >
                      Documentation
                    </a>
                  </li>
                </ul>
              </IcisPlate>
              <IcisPlate className="io-tool">
                <div className="io-tool__head">
                  <h3>SED / ZED</h3>
                  <span className="io-tool__role">Level editors</span>
                </div>
                <p>
                  Later ports that supersede JED for building Jedi Knight and
                  Mysteries of the Sith levels.
                </p>
                <ul className="io-ge__links">
                  <li>
                    <a
                      href="https://github.com/smlu/SED"
                      rel="noopener"
                      className="io-ext"
                    >
                      SED source and releases (GitHub)
                    </a>
                  </li>
                </ul>
              </IcisPlate>
            </div>
          </section>
        </div>
      </IcisBezel>
    </WithSidebar>
  );
}
