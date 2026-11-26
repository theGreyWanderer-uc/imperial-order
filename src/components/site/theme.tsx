"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  IcisThemeProvider,
  icisThemeOptions,
  isIcisTheme,
  type IcisTheme,
} from "@/components/icis";

export const DEFAULT_THEME: IcisTheme = "minimal";
const STORAGE_KEY = "io-theme";
const EVENT = "io-theme-change";

function readTheme(): IcisTheme {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isIcisTheme(stored) ? stored : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function writeTheme(theme: IcisTheme) {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* storage unavailable: the choice lasts for this page view only */
  }
  window.dispatchEvent(new Event(EVENT));
}

const ThemeContext = createContext<{
  theme: IcisTheme;
  setTheme: (theme: IcisTheme) => void;
}>({
  theme: DEFAULT_THEME,
  setTheme: () => {},
});

/** Site-wide ICIS theme, remembered per browser. The server always renders the default. */
export function SiteThemeProvider({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => DEFAULT_THEME);
  return (
    <ThemeContext.Provider value={{ theme, setTheme: writeTheme }}>
      <IcisThemeProvider theme={theme} {...(className ? { className } : {})}>
        {children}
      </IcisThemeProvider>
    </ThemeContext.Provider>
  );
}

export function ThemeSelect() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <label className="io-theme">
      <span className="icis-legend">Visual theme</span>
      <select
        value={theme}
        onChange={(event) => {
          if (isIcisTheme(event.target.value)) setTheme(event.target.value);
        }}
      >
        {icisThemeOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
