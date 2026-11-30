import { useLocale } from "../i18n/LocaleProvider";

export function Experience() {
  const { t } = useLocale();

  return (
    <section id="experience" className="cv-section" aria-labelledby="experience-title">
      <div className="shell section-split">
        <h2 id="experience-title" className="section-heading">{t.experience.title}</h2>
        <ol className="experience-list">
          {t.experience.jobs.map((job) => (
            <li key={job.company} className="experience-row">
              <div className="experience-meta">
                <p>{job.dates}</p>
                {job.place && <p>{job.place}</p>}
              </div>
              <div>
                <h3 className="entry-heading">
                  {job.href ? <a href={job.href} className="text-link">{job.company}</a> : job.company}
                </h3>
                <p className="experience-role">{job.role}</p>
                {job.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="entry-summary">{paragraph}</p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
