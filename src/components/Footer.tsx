import { useLocale } from "../i18n/LocaleProvider";
import { LanguageToggle } from "./LanguageToggle";

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="cv-footer">
      <div className="shell footer-inner">
        <p className="wordmark">{t.name}</p>
        <p>{t.footer.place}</p>
        <LanguageToggle />
      </div>
    </footer>
  );
}
