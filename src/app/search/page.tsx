import type { Metadata } from "next";
import { Suspense } from "react";
import { IcisBezel } from "@/components/icis";
import { WithSidebar } from "@/components/site/parts";
import { SearchResults } from "./results";

export const metadata: Metadata = { title: "Search" };

/** Static shell; the results are worked out in the browser (see results.tsx). */
export default function SearchPage() {
  return (
    <WithSidebar>
      <IcisBezel title="Search" headingLevel={2}>
        <Suspense
          fallback={
            <header className="io-archive-head">
              <h1>Search the holonet</h1>
              <p className="io-note">Searching…</p>
            </header>
          }
        >
          <SearchResults />
        </Suspense>
      </IcisBezel>
    </WithSidebar>
  );
}
