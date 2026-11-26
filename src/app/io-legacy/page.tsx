/* eslint-disable @next/next/no-img-element -- archived banner art with fixed dimensions */
import type { Metadata } from "next";
import Link from "next/link";
import {
  IcisBezel,
  IcisGlyphText,
  IcisIndicator,
  IcisPlate,
  IcisReadout,
  IcisScreen,
} from "@/components/icis";
import art from "../../../content/legacy/concourse-art.json";
import {
  getLegacyEntry,
  legacyHref,
  legacyManifest,
  legacySites,
  resolveLegacyUrl,
} from "@/lib/legacy";
import { withBase } from "@/lib/base-path";

/*
 * The Main Concourse of the hand-coded imperialorder.org
 * (archiveindex.php, newest capture May 2026), rebuilt in ICIS.
 * Links go to the imported pages under /legacy/. Targets on sister sites that
 * are not imported yet render as plain text.
 */

export const metadata: Metadata = {
  title: "IO Legacy · Main Concourse",
  description:
    "The Imperial Order's original Main Concourse and Audience Chamber, 1997–2005.",
};

type Item = { label: string; url: string };

const IO = "http://www.imperialorder.org/";

const navGroups: { title: string; items: Item[] }[] = [
  {
    title: "Join the Empire",
    items: [
      { label: "Main Concourse", url: "/io-legacy/" },
      { label: "Membership Application", url: `${IO}application.php` },
      { label: "Training Center", url: `${IO}training/` },
      { label: "Propaganda Center", url: `${IO}join/propaganda/` },
      { label: "About Us", url: `${IO}about.php` },
    ],
  },
  {
    title: "Communications",
    items: [
      { label: "Imperial Holonet", url: "/holonet/" },
      { label: "Internet Relay Chat", url: `${IO}irc.php` },
      { label: "Member E-Mail", url: "http://www.imperialorder.net/webmail/" },
      { label: "Holonet Journal", url: `${IO}journal/` },
    ],
  },
  {
    title: "Documentation",
    items: [
      { label: "Code of Conduct", url: `${IO}docs/coc/` },
      { label: "Fleet Operations Manual", url: `${IO}docs/fleetops/` },
      { label: "Training Manual", url: `${IO}docs/train/` },
      { label: "Frequently Asked Questions", url: `${IO}docs/faq/` },
      { label: "Imperial Charter", url: `${IO}docs/charter/` },
    ],
  },
  {
    title: "Personnel",
    items: [
      {
        label: "Officer Database",
        url: "http://ino.tcm-services.net/database/list.php",
      },
      { label: "Payroll", url: "http://ino.tcm-services.net/payroll/" },
      { label: "Support", url: `${IO}support.php` },
      { label: "Resources", url: `${IO}resources.php` },
      { label: "Imperial Development", url: "http://idev.tcm-services.net/" },
    ],
  },
  {
    title: "Imperial Archives",
    items: [
      { label: "Battle Archives", url: `${IO}archives/battles/` },
      { label: "Image Archives", url: `${IO}archives/image/` },
      { label: "Story Archives", url: `${IO}archives/story/` },
      { label: "Imperial Timeline", url: `${IO}archives/timeline/` },
      { label: "Treatise Imperialis", url: "http://www.imperialorder.net/TI/" },
    ],
  },
  {
    title: "Sector Plexus",
    items: [
      { label: "Order of Battle", url: `${IO}fleetcommand/oob/` },
      { label: "Fleet Listings", url: `${IO}fleetcommand/fleet/` },
      { label: "The Galaxy", url: `${IO}galaxy/` },
      { label: "ESD Leviathan", url: `${IO}leviathan/` },
    ],
  },
  {
    title: "Imperial Domains",
    items: [
      { label: "Imperial Order .ORG", url: "/io-legacy/" },
      { label: "Imperial Order .NET", url: "http://www.imperialorder.net/" },
    ],
  },
];

const divisions = [
  {
    name: "Imperial Intelligence",
    blurb: "An elite division of the Imperial Order",
    url: "http://intel.imperialorder.org/",
    image: art.intel,
  },
  {
    name: "Imperial Naval Pilots",
    blurb: "TIE Fighter, X-Wing vs. TIE Fighter and X-Wing Alliance",
    url: "http://navalpilots.imperialorder.org/",
    image: art.navalpilots,
  },
  {
    name: "The Dark Jedi Order",
    blurb: "An elite division of the Imperial Order",
    url: "http://www.darkjediorder.org/",
    image: art.djo,
  },
  {
    name: "CompForce Commandos",
    blurb:
      "Jedi Knight, Jedi Outcast, Jedi Academy, Battlefront and Galactic Battlegrounds",
    url: "http://compforce.imperialorder.org/",
    image: art.compforce,
  },
];

const highCommand: Item[] = [
  { label: "Imperial Command Authority", url: `${IO}ica/` },
  { label: "The Executor", url: "http://www.darkjediorder.org/executor/" },
  { label: "Chief of Operations", url: "http://www.2ndfleet.org/cho/" },
  {
    label: "Central Director of Intel",
    url: "http://intel.imperialorder.org/",
  },
  { label: "Development Office", url: "http://dev.tcm-services.net/" },
  { label: "Information Office", url: "http://ino.tcm-services.net/" },
  { label: "Morale Office", url: "http://morale.subjugator.net/" },
  { label: "Strategic Command Office", url: "" },
  { label: "Training Office", url: "http://www.imperialorder.net/tigris/" },
  { label: "War Office", url: "http://war.tcm-services.net/" },
];

const gaming: Item[] = [
  { label: "The War Room", url: `${IO}warroom/` },
  { label: "Gaming Ladders", url: "http://war.tcm-services.net/ladders.html" },
  { label: "Current Battle", url: `${IO}warroom/` },
  { label: "Imperial Trade Federation", url: "http://www.tradefederation.de/" },
];

const starWarsLinks: Item[] = [
  { label: "StarWars.com", url: "https://www.starwars.com/" },
  { label: "LucasArts", url: "http://www.lucasarts.com/" },
  { label: "Lucasfilm", url: "https://www.lucasfilm.com/" },
  { label: "LucasFiles", url: "http://www.lucasfiles.com/" },
  { label: "LucasForums", url: "http://www.lucasforums.com/" },
];

/**
 * Not on the original concourse: the imported sister sites, each linked to
 * its home page (the Morale Office for Subjugator, whose own home page only
 * survives as a parked-domain capture; the IO folder for praetorian.net,
 * whose homepage was the owner's personal portal).
 */
const networkSites: { site: string; slug: string; label: string }[] = [
  {
    site: "Imperial Order .NET",
    slug: "imperialorder.net",
    label: "imperialorder.net",
  },
  { site: "TCM Services", slug: "tcm-services.net", label: "tcm-services.net" },
  { site: "Virulent Network", slug: "virulent.de", label: "virulent.de" },
  {
    site: "Subjugator",
    slug: "morale.subjugator.net",
    label: "subjugator.net",
  },
  {
    site: "Dark Jedi Order",
    slug: "darkjediorder.org",
    label: "darkjediorder.org",
  },
  { site: "Second Fleet", slug: "2ndfleet.org", label: "2ndfleet.org" },
  { site: "Darksun.dk", slug: "darksun.dk", label: "darksun.dk" },
  {
    site: "Praetorian.net",
    slug: "praetorian.net/io",
    label: "praetorian.net",
  },
  { site: "The Krath Order", slug: "krathorder.org", label: "krathorder.org" },
  // Several hosts, no single home page: opens the site index.
  { site: "Member Sites", slug: "", label: "GeoCities, Xoom, VirtualAve…" },
];

function NetworkSites() {
  return (
    <ul className="ioc-links ioc-network">
      {networkSites.map(({ site, slug, label }) => {
        const count = legacySites.find((s) => s.name === site)?.count ?? 0;
        const href = getLegacyEntry(slug) ? legacyHref(slug) : "/legacy/";
        return (
          <li key={site}>
            <Link href={href}>
              {site}
              <span className="ioc-network__meta">
                {label} · {count.toLocaleString("en-US")} pages
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Same-site paths stay; IO URLs resolve to imported pages; others are external. */
function hrefFor(item: Item, external: boolean): string | null {
  if (!item.url) return null;
  if (item.url.startsWith("/")) return item.url;
  const local = resolveLegacyUrl(item.url);
  if (local) return local;
  return external ? item.url : null;
}

function ItemList({
  items,
  external = false,
}: {
  items: Item[];
  external?: boolean;
}) {
  return (
    <ul className="ioc-links">
      {items.map((item) => {
        const href = hrefFor(item, external);
        return (
          <li key={item.label}>
            {href ? (
              href.startsWith("http") ? (
                <a href={href} rel="noopener" className="io-ext">
                  {item.label}
                </a>
              ) : (
                <Link href={href}>{item.label}</Link>
              )
            ) : (
              <span aria-disabled="true">{item.label}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function LegacyConcoursePage() {
  const about = resolveLegacyUrl(`${IO}about.php`);
  return (
    <main id="io-main" className="ioc">
      <IcisBezel className="ioc-head" chamfer="lg" screws>
        <div className="ioc-head__grid">
          <div className="ioc-head__title">
            <IcisGlyphText script="aurebesh" text="Main Concourse" />
            <h1>Main Concourse</h1>
            <p>and Audience Chamber · 1997–2005</p>
            <Link
              href="/legacy/"
              className="icis-button io-lamplink"
              data-variant="lamp"
              data-lamp="white"
            >
              Site index · {legacyManifest.length.toLocaleString("en-US")} pages
            </Link>
          </div>
          {art.banner ? (
            <IcisScreen className="ioc-head__screen" scanlines>
              <img
                src={withBase(art.banner)}
                alt="TIE fighters over a planet, with the motto Distinction and Honor"
                width={900}
                height={182}
              />
            </IcisScreen>
          ) : null}
        </div>
      </IcisBezel>

      <div className="ioc-layout">
        <nav className="ioc-nav" aria-label="Concourse">
          {navGroups.map((group) => (
            <IcisBezel
              key={group.title}
              title={group.title}
              headingLevel={2}
              chamfer="sm"
            >
              <IcisPlate>
                <ItemList items={group.items} />
              </IcisPlate>
            </IcisBezel>
          ))}
          <IcisBezel title="Network sites" headingLevel={2} chamfer="sm">
            <IcisPlate>
              <NetworkSites />
            </IcisPlate>
          </IcisBezel>
        </nav>

        <div className="ioc-main">
          <div className="ioc-top">
            <IcisBezel title="Welcome to the Imperial Order" headingLevel={2}>
              <IcisScreen glow={false} className="ioc-welcome">
                <p>
                  Twelve years have passed since the fateful Battle of Endor.
                  The Empire has successfully regained control over many sectors
                  and planetary systems that had fallen into Rebel hands,
                  including the Imperial capital of Coruscant. The Imperial
                  Fleet is once again a war machine of unstoppable power fueled
                  by the desire to conquer and restore order throughout the
                  Galaxy.
                </p>
                <p>
                  The Imperial Order rose to power four and a half years after
                  the Battle of Endor. In the years between the Battle of Endor
                  and the Imperial Order&apos;s formation, Grand Admiral Ged
                  Larsen, along with the most loyal and dedicated servants of
                  the Empire, rebuilt the scattered Imperial Fleets during this
                  period of galactic upheaval. Striking from Outer Rim systems
                  still loyal to the Empire, the forces of the Imperial Order
                  battled their way towards the Galactic Core and Coruscant
                  itself. Over the years, the Imperial Order gained system after
                  system, until, five years after the Imperial Order was
                  founded, Coruscant was re-taken and Rebels were driven away.
                  It was after that momentous battle that Ged Larsen took the
                  mantle of Emperor, in conjunction with Palpatine&apos;s wishes
                  that the last surviving Grand Admiral succeed his throne.
                </p>
                <p>
                  After the Battle of Coruscant, and the Rebirth of the Empire
                  in its rightful place on Coruscant, the Imperial Order enjoyed
                  a time of relative peace and prosperity. The Rebel Alliance
                  fell further into disarray and became disjointed and
                  fragmented. Through diplomacy and the hope for a better
                  future, hundreds of star systems rallied to the Empire and
                  proclaimed their loyalty to the new Emperor. Much has changed
                  since those days…
                </p>
                {about ? (
                  <Link
                    href={about}
                    className="icis-button io-lamplink"
                    data-variant="trace"
                  >
                    Read more
                  </Link>
                ) : null}
              </IcisScreen>
            </IcisBezel>

            <IcisBezel title="Holonet newsfeed" headingLevel={2} chamfer="sm">
              <IcisPlate className="ioc-feed">
                <IcisIndicator state="offline">Feed offline</IcisIndicator>
                <p>
                  Holonet Newsfeed is currently undergoing modifications in
                  conjunction with the new domain layout. Please be patient.
                </p>
                <IcisReadout
                  label="Imperial citizen ID number"
                  value="7714"
                  face="numeric"
                />
              </IcisPlate>
            </IcisBezel>
          </div>

          <IcisBezel title="Imperial Order divisions" headingLevel={2}>
            <ul className="ioc-divisions">
              {divisions.map((division) => {
                const href = resolveLegacyUrl(division.url);
                const body = (
                  <>
                    {division.image ? (
                      <img
                        src={withBase(division.image)}
                        alt=""
                        width={325}
                        height={70}
                      />
                    ) : null}
                    <span className="ioc-division__name">{division.name}</span>
                    <span className="ioc-division__blurb">
                      {division.blurb}
                    </span>
                  </>
                );
                return (
                  <li key={division.name}>
                    {href ? (
                      <Link href={href} className="ioc-division">
                        {body}
                      </Link>
                    ) : (
                      <div className="ioc-division" aria-disabled="true">
                        {body}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </IcisBezel>

          <div className="ioc-panels">
            <IcisBezel title="The High Command" headingLevel={2} chamfer="sm">
              <IcisPlate>
                <ItemList items={highCommand} />
              </IcisPlate>
            </IcisBezel>
            <div className="ioc-stack">
              <IcisBezel title="Gaming events" headingLevel={2} chamfer="sm">
                <IcisPlate>
                  <ItemList items={gaming} />
                </IcisPlate>
              </IcisBezel>
              <IcisBezel
                title="Projects and resources"
                headingLevel={2}
                chamfer="sm"
              >
                <IcisPlate>
                  <IcisIndicator state="offline">To be announced</IcisIndicator>
                </IcisPlate>
              </IcisBezel>
            </div>
            <div className="ioc-stack">
              <IcisBezel
                title="Site of the month"
                headingLevel={2}
                chamfer="sm"
              >
                <IcisPlate>
                  <IcisReadout label="Selection" value="TBA" />
                </IcisPlate>
              </IcisBezel>
              <IcisBezel title="Star Wars links" headingLevel={2} chamfer="sm">
                <IcisPlate>
                  <ItemList items={starWarsLinks} external />
                </IcisPlate>
              </IcisBezel>
            </div>
          </div>
        </div>
      </div>

      <p className="ioc-copy">
        Copyright © 1997–2005 The Imperial Order®. All rights reserved. Site
        owned, maintained and created by Ged Larsen.
      </p>
    </main>
  );
}
