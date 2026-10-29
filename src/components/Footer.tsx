import { useLocale } from "../i18n/LocaleProvider";
import { LanguageToggle } from "./LanguageToggle";

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="border-t border-ink/10 px-5 py-8 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm text-muted">
        <p className="font-serif text-lg text-ink">{t.name}</p>
        <p>{t.footer.place}</p>
        <LanguageToggle />
      </div>
    </footer>
  );
}
