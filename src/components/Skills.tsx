import { useLocale } from "../i18n/LocaleProvider";

export function Skills() {
  const { t } = useLocale();

  return (
    <section id="skills" className="cv-section" aria-labelledby="skills-title">
      <div className="shell">
        <h2 id="skills-title" className="section-heading">{t.skills.title}</h2>
        <ul className="skill-grid">
          {t.skills.items.map((skill) => (
            <li key={skill.title}>
              <h3 className="skill-heading">{skill.title}</h3>
              <p className="entry-summary">{skill.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
