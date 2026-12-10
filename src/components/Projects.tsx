import { useState } from "react";
import type { Project } from "../content/cv";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useLocale } from "../i18n/LocaleProvider";

const hoverQuery = "(any-hover: hover) and (any-pointer: fine)";
const media = import.meta.glob<string>([
  "../assets/projects/*/{cover.webp,cover.png,detail.webp,preview.gif}",
  "!../assets/projects/dose/**",
], {
  eager: true,
  import: "default",
  query: "?url",
});

function GifPreview({ src }: { src: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      alt=""
      src={src}
      onLoad={() => setLoaded(true)}
      className={`project-preview ${loaded ? "" : "invisible"}`}
    />
  );
}

function ProjectCard({
  project,
  reducedMotion,
}: {
  project: Project;
  reducedMotion: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const { locale } = useLocale();
  const cover = media[`../assets/projects/${project.id}/cover.webp`]
    ?? media[`../assets/projects/${project.id}/cover.png`];
  const detail = media[`../assets/projects/${project.id}/detail.webp`];
  const gif = media[`../assets/projects/${project.id}/preview.gif`];
  const id = `project-${project.id}`;

  return (
    <li className={project.id === "dose" ? "project-panel project-featured" : "project-panel"}>
      <a
        href={project.href}
        target="_blank"
        rel="noopener"
        aria-labelledby={`${id}-title ${id}-link`}
        aria-describedby={`${id}-summary`}
        onPointerEnter={(event) => {
          if (gif && event.pointerType === "mouse" && window.matchMedia(hoverQuery).matches) {
            setHovered(true);
          }
        }}
        onPointerLeave={() => setHovered(false)}
        onPointerCancel={() => setHovered(false)}
        className="project-link"
      >
        {(cover || gif) && (
          <div className="project-media" data-kind="product" aria-hidden="true">
            {cover && <img src={cover} alt="" loading="lazy" />}
            {detail && <img src={detail} alt="" loading="lazy" className="project-detail" />}
            {gif && hovered && !reducedMotion && <GifPreview src={gif} />}
          </div>
        )}
        <div className="project-copy">
          <h3 id={`${id}-title`} className="entry-heading">{project.name}</h3>
          <p id={`${id}-summary`} className="entry-summary">{project.summary}</p>
          <span id={`${id}-link`} className="project-source">{project.linkLabel}</span>
        </div>
      </a>
      <details className="project-skills">
        <summary>{locale === "ru" ? "Функции и технологии" : "Features and technologies"}</summary>
        <ul>
          {project.details.map(({ title, summary }) => (
            <li key={title}>
              <h4 className="skill-heading">{title}</h4>
              <p className="entry-summary">{summary}</p>
            </li>
          ))}
        </ul>
      </details>
    </li>
  );
}

export function Projects() {
  const { t } = useLocale();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section id="projects" className="cv-section" aria-labelledby="projects-title">
      <div className="shell">
        <h2 id="projects-title" className="section-heading">{t.projects.title}</h2>
        <ul className="project-grid">
          {t.projects.items.map((project) => (
            <ProjectCard key={project.id} project={project} reducedMotion={reducedMotion} />
          ))}
        </ul>
      </div>
    </section>
  );
}
