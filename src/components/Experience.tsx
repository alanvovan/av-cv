import { useLocale } from "../i18n/LocaleProvider";

export function Experience() {
  const { t } = useLocale();

  return (
    <section id="experience" className="scroll-mt-24 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-serif text-5xl text-ink md:text-6xl">{t.experience.title}</h2>
        <ol className="mt-12">
          {t.experience.jobs.map((job) => (
            <li key={job.company} className="mt-12 first:mt-0">
              <p className="text-sm text-muted">
                {job.dates}
                {job.place ? ` · ${job.place}` : ""}
              </p>
              <h3 className="mt-2 font-serif text-3xl text-ink md:text-4xl">
                {job.href ? (
                  <a
                    href={job.href}
                    className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                  >
                    {job.company}
                  </a>
                ) : (
                  job.company
                )}
              </h3>
              <p className="mt-2 text-ink">{job.role}</p>
              <p className="mt-4 max-w-2xl text-lg text-ink/80">{job.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
