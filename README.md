# The Imperial Order — rebuilt site

A rebuild of **imperialorder.org**, the Star Wars online club founded in 1997,
in Next.js and styled with the **tgwICIS** Imperial console components. It
has two parts:

- **The Main Concourse**: the club's 2018–2022 WordPress site, reconstructed
  like for like.
- **IO Legacy**: the club's web presence from 1997 to 2008, its main site,
  sister sites, offices and members' pages, recovered from the Wayback
  Machine and brought back as browsable pages.

Everything is static. All content comes from archived copies of the old
sites; the site doesn't connect to anything online.

## The Main Concourse

| Original                                                                                         | Here                                                         |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| Home                                                                                             | `/`: section tiles, Main Concourse feature, gallery, sidebar |
| 20 posts (2018–2022)                                                                             | `/<slug>/`                                                   |
| Pages: IO Battles, Game Editing, Literature, IO Members gallery, SWMA gallery, Emperor's Journal | `/<slug>/`                                                   |
| Category and author archives                                                                     | `/category/<slug>/`, `/author/ged-larsen/`                   |
| Search                                                                                           | `/search/?q=`, plus a quick title search in the nav bar      |
| Breaking-news ticker; Recent, Popular and Comments tabs; Categories widget                       | Every page                                                   |

URLs keep WordPress's trailing slash, so old links still resolve. Game
Editing (`/game-editing/`) is written by hand: the classic editors, their
status and their modern replacements.

**Gaps the archive can't fill:** the Game Editing download files, 30 SWMA
gallery photos, page-view counts and comments, and two pages that were never
archived (`content/extract-report.md`). The site shows a note rather than
inventing anything. The Holonet forum is a placeholder.

## IO Legacy

`/io-legacy/` is the old Main Concourse, rebuilt by hand, with a **Network
sites** panel leading to each sister site. `/legacy/` (the **IO Archives**
nav item) is the site index: every site, section and page.

Every page keeps its original address under `/legacy/`, so
`imperialorder.org/docs/coc/` is `/legacy/imperialorder.org/docs/coc/`. Each
page shows a breadcrumb, its original title and address, its archive date,
its section's menu, and previous and next links. Framed pages show their main
frame's content, and the downloads the old sites offered (battle missions,
Treatise Imperialis files, IRC meeting logs) are linked from their pages.

**4,649 pages across eleven sites:**

| Site                                                              | Pages | What's there                                                                             |
| ----------------------------------------------------------------- | ----: | ---------------------------------------------------------------------------------------- |
| imperialorder.org                                                 | 1,694 | The main site 1997–2005, with the intel, navalpilots and compforce subdomains            |
| tcm-services.net                                                  | 1,310 | Office and unit sites: Information, Development, War, Communications, wings, squadrons   |
| virulent.de                                                       |   492 | Flight Office, Treatise Imperialis 33–48, gaming ladders, Trade Federation, ISD Virulent |
| Member Sites (GeoCities, Xoom, Mindspring, VirtualAve and others) |   365 | Offices and members' own pages: Morale Office, Logistics, Battle Group Arrowhead…        |
| imperialorder.net                                                 |   200 | Treatise Imperialis archive, PLT Tigris                                                  |
| darksun.dk                                                        |   179 | The Morale Office 2001–2003: Weekly Laugh, casino, members database, Sith Order          |
| subjugator.net                                                    |   170 | Morale Office, SSD Subjugator                                                            |
| darkjediorder.org                                                 |   109 | Dark Jedi Order, the Executor, Order of the Sith                                         |
| praetorian.net                                                    |    61 | The club's first home, 1998–99, and the IO Art Gallery                                   |
| krathorder.org                                                    |    37 | The Krath Order                                                                          |
| 2ndfleet.org                                                      |    32 | Second Fleet, Chief of Operations                                                        |

Several domains later passed to other owners or other uses; only their club
years are included. Forums, parked pages and placeholder captures are left
out. Where the archive kept several versions of a page, the newest one with
real content is shown. `content/legacy/import-report.md` lists every page by
section and what the archive never had.

## How it's put together

```text
content/wordpress.json      The Main Concourse: posts, pages, categories
content/legacy/             IO Legacy: manifest, one JSON file per page, import report
public/wp-content/uploads/  Images the Main Concourse uses
public/legacy-files/        Images and downloads the IO Legacy pages use
public/fonts/icis/          Optional ICIS display faces
src/lib/content.ts          Reads the Main Concourse content
src/lib/legacy.ts           Reads the IO Legacy pages
src/lib/base-path.ts        Adds the sub-path prefix (see below)
src/lib/menu.ts             Navigation bar
src/components/icis/        tgwICIS components (vendored; changes belong in tgwICIS)
src/components/site/        Site chrome: theme, masthead, nav, ticker, cards, sidebar
src/app/                    Routes
```

The archived HTML was cleaned when it was imported: only allow-listed tags
and attributes are kept, scripts are removed, and links and images point to
the local copies.

**Themes:** the site uses the ICIS theme set, with **Minimal Standard** as
the default. Visitors can switch with the _Visual theme_ menu in the
masthead; the choice is saved per browser.

## Running it

Node.js 22.13+ and npm.

```powershell
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run check      # types, lint, formatting
```

`npm run build` writes a fully static site to `out/`, ready for any static
host. Search runs in the browser against `/search-index.json`, and the old
`archiveindex.php` address forwards to `/legacy/` from the page itself.

**Hosting under a sub-path**, such as a GitHub Pages project site
(`https://user.github.io/imperial-order/`): set `NEXT_PUBLIC_BASE_PATH` when
building.

```powershell
$env:NEXT_PUBLIC_BASE_PATH = "/imperial-order"; npm run build
```

In Git Bash, use `MSYS_NO_PATHCONV=1 NEXT_PUBLIC_BASE_PATH=/imperial-order npm run build`,
or Git Bash turns the value into a Windows path. Next adds the prefix to its
own links and assets, and `src/lib/base-path.ts` adds it to the stored HTML,
plain images and the search form. Leave it unset for a root domain.

## Not included

The archive's installers (`*.exe`: game patches, editors, the IO mIRC client)
and sound clips (`*.wav`) aren't in the repository. Their links on the IO
Legacy pages don't resolve in a copy built from it.

## Rights

The site content and images belong to The Imperial Order (Imperial Order
Networks, LLC & Convergent Systems, LLC). Star Wars imagery belongs to its
owners. The ICIS fan fonts in `public/fonts/icis/` have unverified licences
(see tgwICIS `docs/FONTS.md`).
