import { useLocale } from "../i18n/LocaleProvider";

export function About() {
  const { t } = useLocale();

  return (
    <section id="about" className="cv-section" aria-labelledby="about-title">
      <div className="shell section-split">
        <h2 id="about-title" className="section-heading">{t.nav.about}</h2>
        <div>
          <p className="about-lead">{t.about.lead}</p>
          {t.about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="entry-summary">{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
