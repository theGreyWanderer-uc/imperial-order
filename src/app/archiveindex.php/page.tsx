import type { Metadata } from "next";
import Link from "next/link";
import { withBase } from "@/lib/base-path";

export const metadata: Metadata = {
  title: "IO Archives",
  robots: { index: false },
};

/**
 * The original archiveindex.php was the IO Legacy concourse; the "IO
 * Archives" nav item now opens the IO Legacy site index, so old links land
 * there too. A static host can't send a redirect, so the page forwards
 * itself (meta refresh) and shows the link.
 */
export default function ArchiveIndexPage() {
  const target = withBase("/legacy/");
  return (
    <main id="io-main" className="io-main">
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <link rel="canonical" href={target} />
      <p>
        The IO Archives are now the{" "}
        <Link href="/legacy/">IO Legacy site index</Link>.
      </p>
    </main>
  );
}
