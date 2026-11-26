/**
 * The site's URL prefix, for hosting it under a sub-path such as
 * https://user.github.io/imperial-order/. Set NEXT_PUBLIC_BASE_PATH at build
 * time ("/imperial-order"); empty for local development and a root domain.
 *
 * Next applies it to <Link>, router navigation and its own assets through
 * `basePath` in next.config.ts. Everything Next doesn't see goes through
 * these helpers: plain <img> sources from data, and stored HTML (imported
 * legacy pages, WordPress posts) whose links and images start with "/".
 */
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(
  /\/$/,
  "",
);

/** "/legacy-files/x.jpg" → "/imperial-order/legacy-files/x.jpg". */
export function withBase(path: string): string;
export function withBase(path: string | undefined): string | undefined;
export function withBase(path: string | undefined) {
  if (!basePath || !path || !path.startsWith("/") || path.startsWith("//"))
    return path;
  if (path === basePath || path.startsWith(`${basePath}/`)) return path;
  return `${basePath}${path}`;
}

/** The same for every root-relative href, src, poster and srcset in HTML. */
export function withBaseHtml(html: string): string {
  if (!basePath) return html;
  return html
    .replace(
      // Up to the *matching* quote: a double-quoted URL may contain an
      // apostrophe ("/legacy/…/emp's_dice/").
      /\b(href|src|poster)=(["'])(\/(?!\/)(?:(?!\2).)*)\2/gi,
      (_, attr: string, quote: string, path: string) =>
        `${attr}=${quote}${withBase(path)}${quote}`,
    )
    .replace(
      /\bsrcset=(["'])([^"']*)\1/gi,
      (_, quote: string, list: string) =>
        `srcset=${quote}${list
          .split(",")
          .map((part) => part.trim().replace(/^\S+/, (url) => withBase(url)))
          .join(", ")}${quote}`,
    );
}
