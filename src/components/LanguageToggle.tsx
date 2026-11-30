import type { Locale } from "../content/cv";
import { useLocale } from "../i18n/LocaleProvider";

const locales: Locale[] = ["ru", "en"];

export function LanguageToggle() {
  const { locale, setLocale, t } = useLocale();

  return (
    <div role="group" aria-label={t.languageLabel} className="locale-toggle">
      {locales.map((code) => (
        <button
          key={code}
          type="button"
          data-locale={code}
          aria-pressed={locale === code}
          onClick={() => setLocale(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
