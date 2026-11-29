/* eslint-disable @next/next/no-img-element -- archived medal art, served as static files */
import type { Metadata } from "next";
import Link from "next/link";
import {
  IcisBezel,
  IcisIndicator,
  IcisPlate,
  IcisReadout,
} from "@/components/icis";
import { WithSidebar } from "@/components/site/parts";
import { withBase } from "@/lib/base-path";
import {
  campaign,
  eclipse,
  legacyLinks,
  statusInfo,
  unflown,
  type Battle,
} from "@/lib/io-battles";
import { getLegacyEntry, legacyHref } from "@/lib/legacy";

/*
 * Hand-maintained page. It replaces the archived WordPress "IO Battles"
 * placeholder (still in content/wordpress.json as the record of the
 * original) and is not touched by `npm run content:extract`. The battle data
 * lives in src/lib/io-battles.ts.
 */

export const metadata: Metadata = {
  title: "IO Battles",
  description:
    "The Imperial Order's official Battles from 1997 to 2003: who built them, what happens in each one and how it ends, plus the battles whose files are lost and the ones never finished.",
};

const flown = campaign.filter((battle) => battle.number !== "Prologue");
const lostCount = campaign.filter(
  (battle) => battle.status !== "released",
).length;

/** Every numbered battle in order: XXVII after XXVI, XXIX after XXVIII. */
const unflownAfter: Record<string, Battle | undefined> = {
  "battle-26": unflown.find((battle) => battle.number === "XXVII"),
  "battle-28": unflown.find((battle) => battle.number === "XXIX"),
};
const glance = campaign.flatMap((battle) => {
  const next = unflownAfter[battle.id];
  return next ? [battle, next] : [battle];
});

/** Link to an IO Legacy page, or nothing if that page was not imported. */
function LegacyLink({
  slug,
  children,
}: {
  slug?: string | undefined;
  children: string;
}) {
  if (!slug || !getLegacyEntry(slug)) return null;
  return (
    <Link href={legacyHref(slug)} className="io-bt__legacy">
      {children}
    </Link>
  );
}

function Status({ battle }: { battle: Battle }) {
  const info = statusInfo[battle.status];
  return <IcisIndicator state={info.state}>{info.label}</IcisIndicator>;
}

function heading(battle: Battle) {
  return battle.number === "Prologue" ? "Prologue" : `Battle ${battle.number}`;
}

function missionTotal(battle: Battle) {
  if (battle.missionCount) return battle.missionCount;
  const count = battle.parts?.reduce(
    (sum, part) => sum + part.missions.length,
    0,
  );
  return count ? String(count) : undefined;
}

function Facts({ battle }: { battle: Battle }) {
  const missions = missionTotal(battle);
  const rows: [string, string | undefined][] = [
    ["Created by", battle.creators],
    ["Date", battle.date],
    ["Timeline", battle.timeline],
    ["Setting", battle.setting],
    ["Medal", battle.medal?.name],
    ["Missions", missions],
    [
      "Surviving files",
      battle.formats.length
        ? battle.formats.join(" · ")
        : battle.number === "Prologue"
          ? undefined
          : "None",
    ],
  ];
  return (
    <dl className="io-bt__facts">
      {rows
        .filter((row): row is [string, string] => Boolean(row[1]))
        .map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
    </dl>
  );
}

function BattleBody({ battle }: { battle: Battle }) {
  const art = battle.medal?.image;
  return (
    <div className="io-bt__body" data-has-art={art ? "" : undefined}>
      {art ? (
        <figure className="io-bt__medal">
          <img
            src={withBase(art.src)}
            alt={`${battle.medal!.name.replace(/ \(.*\)$/, "")} medal`}
            width={art.width}
            height={art.height}
            loading="lazy"
          />
        </figure>
      ) : null}
      <div className="io-bt__text">
        <Facts battle={battle} />
        {battle.statusNote ? (
          <p className="io-bt__note">{battle.statusNote}</p>
        ) : null}
        <p>{battle.summary}</p>
        {battle.parts?.some((part) => part.missions.length) ? (
          <div className="io-bt__missions">
            {battle.parts.map((part, index) => (
              <div key={part.label ?? index}>
                <h4>{part.label ?? "Missions"}</h4>
                {part.missions.length ? (
                  <ol>
                    {part.missions.map((mission) => (
                      <li key={mission}>{mission}</li>
                    ))}
                  </ol>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}
        {battle.outcome ? (
          <div className="io-bt__outcome">
            <h4>
              {battle.number === "Prologue"
                ? "Outcome"
                : "If the battle is won"}
            </h4>
            {battle.outcomeNote ? (
              <IcisIndicator state="caution">
                {battle.outcomeNote}
              </IcisIndicator>
            ) : null}
            <p>{battle.outcome}</p>
          </div>
        ) : null}
        <LegacyLink slug={battle.archive}>Original archive page</LegacyLink>
      </div>
    </div>
  );
}

export default function IoBattlesPage() {
  return (
    <WithSidebar>
      <IcisBezel title="Battle Room" headingLevel={2}>
        <div className="io-ge io-bt">
          <header className="io-ge__head">
            <h1>IO Battles</h1>
            <p>
              From 1997 the Imperial Order told its story through official
              Battles: linked mission campaigns that members flew in TIE
              Fighter, X-Wing vs. TIE Fighter and X-Wing Alliance, and later in
              Galactic Battlegrounds and Jedi Knight. Every officer who finished
              all the missions of a battle received its medal. Together they
              follow the Order from a secret fleet at Ryloth to the retaking of
              Coruscant.
            </p>
            <IcisPlate className="io-ge__stats">
              <IcisReadout label="Battles flown" value={flown.length} />
              <IcisReadout label="Years" value="1997–2003" />
              <IcisReadout label="With lost files" value={lostCount} />
            </IcisPlate>
          </header>

          <section aria-labelledby="bt-glance" className="io-ge__section">
            <h2 id="bt-glance">At a glance</h2>
            <div className="io-ge__table-wrap">
              <table className="io-ge__table io-bt__table">
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Battle</th>
                    <th scope="col">Created by</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {glance.map((battle) => (
                    <tr key={battle.id}>
                      <th scope="row">
                        {battle.number === "Prologue" ? "—" : battle.number}
                      </th>
                      <td>
                        <a href={`#${battle.id}`}>{battle.title}</a>
                      </td>
                      <td className="io-bt__who">{battle.creators}</td>
                      <td>
                        <Status battle={battle} />
                      </td>
                    </tr>
                  ))}
                  {eclipse.battles.map((battle) => (
                    <tr key={battle.number}>
                      <th scope="row">{battle.number}</th>
                      <td>
                        <a href="#eclipse">{battle.title}</a>
                      </td>
                      <td className="io-bt__who">{battle.note}</td>
                      <td>
                        <IcisIndicator state={statusInfo.planned.state}>
                          {statusInfo.planned.label}
                        </IcisIndicator>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="bt-campaign" className="io-ge__section">
            <h2 id="bt-campaign">
              The campaign
              <span className="io-ge__games">
                Prologue and Battles I–XXVIII · open any battle for its missions
                and story
              </span>
            </h2>
            <ol className="io-bt__list">
              {campaign.map((battle) => (
                <li key={battle.id} id={battle.id}>
                  <details
                    className="io-bt__battle icis-plate"
                    data-variant="recess"
                  >
                    <summary>
                      <span className="io-bt__num">{heading(battle)}</span>
                      <span className="io-bt__title">{battle.title}</span>
                      <span className="io-bt__when">{battle.timeline}</span>
                      {battle.status !== "released" ? (
                        <Status battle={battle} />
                      ) : null}
                    </summary>
                    <BattleBody battle={battle} />
                  </details>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="bt-lost" className="io-ge__section">
            <h2 id="bt-lost">
              Lost and unfinished
              <span className="io-ge__games">
                What happened to the battles that are missing
              </span>
            </h2>
            <p className="io-bt__lead">
              Two battles that members flew have lost files:{" "}
              <a href="#battle-25">Battle XXV, Rebirth of the Empire</a>, has no
              surviving mission files at all, and the second part of{" "}
              <a href="#battle-19">Battle XIX, Pride of the Dark Side</a>, is
              gone. The battles below were announced or planned, but never
              flown.
            </p>
            <ul className="io-ge__tools">
              {unflown.map((battle) => (
                <li key={battle.id} id={battle.id}>
                  <IcisPlate className="io-tool">
                    <div className="io-tool__head">
                      <h3>
                        Battle {battle.number}: {battle.title}
                      </h3>
                      <Status battle={battle} />
                    </div>
                    <Facts battle={battle} />
                    <p>{battle.summary}</p>
                    <LegacyLink slug={battle.archive}>
                      Original archive page
                    </LegacyLink>
                  </IcisPlate>
                </li>
              ))}
            </ul>
            <IcisPlate className="io-tool" id="eclipse">
              <div className="io-tool__head">
                <h3>Battles XXX–XXXV: Eclipse of the Force</h3>
                <IcisIndicator state={statusInfo.planned.state}>
                  {statusInfo.planned.label}
                </IcisIndicator>
              </div>
              <p>{eclipse.summary}</p>
              <ul className="io-bt__eclipse">
                {eclipse.battles.map((battle) => (
                  <li key={battle.number}>
                    <span className="io-bt__num">{battle.number}</span>
                    <span>
                      {getLegacyEntry(battle.archive) ? (
                        <Link href={legacyHref(battle.archive)}>
                          {battle.title}
                        </Link>
                      ) : (
                        battle.title
                      )}
                      <span className="io-bt__when">
                        {battle.note} · {battle.timeline}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </IcisPlate>
          </section>

          <section aria-labelledby="bt-legacy" className="io-ge__section">
            <h2 id="bt-legacy">
              In IO Legacy
              <span className="io-ge__games">
                The original battle pages, as archived
              </span>
            </h2>
            <ul className="io-bt__links">
              {legacyLinks
                .filter((link) => getLegacyEntry(link.slug))
                .map((link) => (
                  <li key={link.slug}>
                    <Link href={legacyHref(link.slug)}>{link.label}</Link>
                    <span>{link.note}</span>
                  </li>
                ))}
            </ul>
          </section>
        </div>
      </IcisBezel>
    </WithSidebar>
  );
}
