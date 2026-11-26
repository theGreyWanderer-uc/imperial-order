import type { Metadata } from "next";
import Link from "next/link";
import { IcisBezel, IcisPlate, IcisReadout } from "@/components/icis";
import {
  type LegacyEntry,
  legacyHref,
  legacyManifest,
  legacySites,
  sectionAnchor,
} from "@/lib/legacy";

export const metadata: Metadata = {
  title: "IO Legacy · Site index",
  description:
    "Every archived page of the Imperial Order's 1997–2008 sites, by site and section.",
};

/**
 * A page's address as shown under its title: just the path when the whole
 * section is on one host ("/training/started.php"), else host and path.
 */
function shortAddress(address: string, pages: LegacyEntry[]) {
  const host = (a: string) => a.split("/", 1)[0] ?? "";
  const own = host(address);
  const oneHost = pages.every((p) => host(p.address) === own);
  return oneHost ? address.slice(own.length) || "/" : address;
}

export default function LegacyIndexPage() {
  return (
    <main id="io-main" className="ioc">
      <nav className="io-crumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <Link href="/io-legacy/">IO Legacy</Link>
          </li>
          <li aria-current="page">Site index</li>
        </ol>
      </nav>
      <IcisBezel title="Site index" headingLevel={2}>
        <header className="io-archive-head">
          <h1>The Imperial Order network</h1>
        </header>
        <IcisPlate className="io-ge__stats">
          <IcisReadout label="Sites" value={legacySites.length} />
          <IcisReadout
            label="Sections"
            value={legacySites.reduce((n, s) => n + s.sections.length, 0)}
          />
          <IcisReadout
            label="Pages"
            value={legacyManifest.length.toLocaleString("en-US")}
          />
        </IcisPlate>
      </IcisBezel>

      {legacySites.map((site) => (
        <IcisBezel
          key={site.name}
          title={`${site.name} · ${site.count.toLocaleString("en-US")} pages`}
          headingLevel={2}
          chamfer="sm"
        >
          <div className="ioi-sections">
            {site.sections.map((section) => (
              <details
                key={section.name}
                id={sectionAnchor(site.name, section.name)}
                className="ioi-section"
              >
                <summary>
                  <span>{section.name}</span>
                  <span className="ioi-count">{section.pages.length}</span>
                </summary>
                <ul>
                  {section.pages.map((page) => (
                    <li key={page.slug}>
                      <Link href={legacyHref(page.slug)}>{page.title}</Link>
                      <span className="ioi-path">
                        {shortAddress(page.address, section.pages)}
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </IcisBezel>
      ))}
    </main>
  );
}
