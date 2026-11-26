"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { IcisButton, IcisPlate } from "@/components/icis";
import type { MenuItem, SearchItem } from "@/lib/content";
import { withBase } from "@/lib/base-path";

const isActive = (pathname: string, href: string) =>
  href === "/"
    ? pathname === "/"
    : pathname === href || pathname === href.replace(/\/$/, "");

/** Disclosure dropdown: a real button with aria-expanded; closes on Escape, outside click or navigation. */
function NavMenu({ item, pathname }: { item: MenuItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent && event.key !== "Escape") return;
      if (
        event instanceof MouseEvent &&
        ref.current?.contains(event.target as Node)
      )
        return;
      setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  if (!("children" in item)) {
    return (
      <li>
        <Link
          className="io-navkey"
          href={item.href}
          aria-current={isActive(pathname, item.href) ? "page" : undefined}
        >
          {item.label}
        </Link>
      </li>
    );
  }
  const current = item.children.some((child) => isActive(pathname, child.href));
  return (
    <li ref={ref} className="io-navitem">
      <button
        type="button"
        className="io-navkey"
        aria-expanded={open}
        aria-controls={id}
        data-current={current || undefined}
        onClick={() => setOpen((value) => !value)}
      >
        {item.label}
        <span className="io-caret" aria-hidden="true" />
      </button>
      <ul id={id} className="io-dropdown" hidden={!open}>
        {item.children.map((child) => (
          <li key={child.href}>
            <Link
              href={child.href}
              aria-current={isActive(pathname, child.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {child.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

function QuickSearch({ index }: { index: readonly SearchItem[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const matches = q
    ? index.filter((item) => item.title.toLowerCase().includes(q)).slice(0, 6)
    : [];

  return (
    <form
      className="io-search"
      role="search"
      action={withBase("/search/")}
      onSubmit={(event) => {
        event.preventDefault();
        if (q) router.push(`/search/?q=${encodeURIComponent(query.trim())}`);
        setQuery("");
      }}
    >
      <label className="icis-sr-only" htmlFor="io-q">
        Search articles
      </label>
      <input
        id="io-q"
        name="q"
        type="search"
        placeholder="Search the holonet"
        autoComplete="off"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setQuery("");
        }}
      />
      {q ? (
        <ul className="io-search__results" aria-live="polite">
          {matches.length ? (
            matches.map((item) => (
              <li key={item.slug}>
                <Link href={`/${item.slug}/`} onClick={() => setQuery("")}>
                  {item.title}
                </Link>
              </li>
            ))
          ) : (
            <li className="io-search__none">
              No title matches. Press Enter to search article text.
            </li>
          )}
        </ul>
      ) : null}
    </form>
  );
}

export function Navbar({
  menu,
  index,
}: {
  menu: readonly MenuItem[];
  index: readonly SearchItem[];
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    // Close the mobile menu after navigating.
    setLastPath(pathname);
    setMenuOpen(false);
  }

  return (
    <IcisPlate variant="metal" className="io-navbar">
      <IcisButton
        className="io-menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="io-nav"
        onClick={() => setMenuOpen((value) => !value)}
      >
        {menuOpen ? "Close menu" : "Menu"}
      </IcisButton>
      <nav
        id="io-nav"
        aria-label="Main"
        className="io-nav"
        data-open={menuOpen || undefined}
      >
        <ul>
          {menu.map((item) => (
            <NavMenu key={item.label} item={item} pathname={pathname} />
          ))}
        </ul>
      </nav>
      <div className="io-tools">
        <QuickSearch index={index} />
      </div>
    </IcisPlate>
  );
}
