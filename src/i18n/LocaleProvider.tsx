import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { cv, type CvContent, type Locale } from "../content/cv";

const STORAGE_KEY = "cv-locale";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: CvContent;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readLocale(): Locale {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "en" ? "en" : "ru";
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(readLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    localStorage.setItem(STORAGE_KEY, locale);
    document.title = cv[locale].meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", cv[locale].meta.description);
  }, [locale]);

  const value = useMemo(
    () => ({ locale, setLocale, t: cv[locale] }),
    [locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return value;
}
