import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Masthead } from "@/components/site/masthead";
import { Navbar } from "@/components/site/navbar";
import { SiteThemeProvider } from "@/components/site/theme";
import { Ticker } from "@/components/site/ticker";
import { articles, menu, searchIndex, site } from "@/lib/content";
import "./fonts.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${site.title} - ${site.description}`,
    template: `%s - ${site.title}`,
  },
  description: `${site.title}: ${site.description}. ${site.tagline}.`,
  robots: { index: false, follow: false },
};

const headlines = articles
  .slice(0, 9)
  .map(({ slug, title }) => ({ slug, title }));

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteThemeProvider className="io-page">
          <a className="io-skip" href="#io-main">
            Skip to content
          </a>
          <div className="io-shell" id="top">
            <header className="io-header">
              <Masthead title={site.title} tagline={site.tagline} />
              <Navbar menu={menu} index={searchIndex} />
              <Ticker headlines={headlines} />
            </header>
            {children}
            <footer className="io-footer">
              <p>{site.footer}</p>
              <a href="#top" className="io-top">
                Back to top ▲
              </a>
            </footer>
          </div>
        </SiteThemeProvider>
      </body>
    </html>
  );
}
