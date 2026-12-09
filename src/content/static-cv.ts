import { cv } from "./cv.ts";

const htmlEntities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
};

function escape(value: string) {
  return value.replace(/[&<>"]/g, (char) => htmlEntities[char]);
}

function link(href: string, label: string, style = "text-link") {
  return `<a href="${escape(href)}" class="${style}">${escape(label)}</a>`;
}

export function staticCv() {
  const { name, role, about, experience, projects, skills, contact, footer, nav } = cv.ru;

  const jobs = experience.jobs.map((job) => `
    <li class="experience-row">
      <div class="experience-meta">
        <p>${escape(job.dates)}</p>
        ${job.place ? `<p>${escape(job.place)}</p>` : ""}
      </div>
      <div>
        <h3 class="entry-heading">${job.href ? link(job.href, job.company) : escape(job.company)}</h3>
        <p class="experience-role">${escape(job.role)}</p>
        ${job.paragraphs.map((paragraph) => `<p class="entry-summary">${escape(paragraph)}</p>`).join("")}
      </div>
    </li>`).join("");

  const projectItems = projects.items.map((project) => `
    <li class="project-panel">
      <a href="${escape(project.href)}" class="project-link">
        <div class="project-copy">
          <h3 class="entry-heading">${escape(project.name)}</h3>
          <p class="entry-summary">${escape(project.summary)}</p>
          <span class="project-source">${escape(project.linkLabel)}</span>
        </div>
      </a>
      <details class="project-skills">
        <summary>Функции и технологии</summary>
        <ul>${project.details.map(({ title, summary }) => `<li><h4 class="skill-heading">${escape(title)}</h4><p class="entry-summary">${escape(summary)}</p></li>`).join("")}</ul>
      </details>
    </li>`).join("");

  const skillItems = skills.items.map((skill) => `
    <li>
      <h3 class="skill-heading">${escape(skill.title)}</h3>
      <p class="entry-summary">${escape(skill.summary)}</p>
    </li>`).join("");

  const contactLinks = [
    ...contact.links,
    { href: `mailto:${contact.email}`, label: contact.email },
  ].map(({ href, label }) => `<li>${link(href, label)}</li>`).join("");

  return `
    <main id="content">
      <section id="hero" class="hero">
        <div class="hero-field hero-fallback" aria-hidden="true"></div>
        <div class="shell intro">
          <h1>${escape(name)}</h1>
          <p class="hero-role">${escape(role)}</p>
          <div class="hero-actions">
            ${link("#skills", nav.skills, "action action-primary")}
            ${link("#contact", nav.contact, "action action-secondary")}
          </div>
        </div>
      </section>
      <section id="about" class="cv-section" aria-labelledby="about-title">
        <div class="shell section-split">
          <h2 id="about-title" class="section-heading">${escape(nav.about)}</h2>
          <div>
            <p class="about-lead">${escape(about.lead)}</p>
            ${about.paragraphs.map((paragraph) => `<p class="entry-summary">${escape(paragraph)}</p>`).join("")}
          </div>
        </div>
      </section>
      <section id="experience" class="cv-section">
        <div class="shell section-split">
          <h2 class="section-heading">${escape(experience.title)}</h2>
          <ol class="experience-list">${jobs}</ol>
        </div>
      </section>
      <section id="projects" class="cv-section">
        <div class="shell">
          <h2 class="section-heading">${escape(projects.title)}</h2>
          <ul class="project-grid static-project-grid">${projectItems}</ul>
        </div>
      </section>
      <section id="skills" class="cv-section">
        <div class="shell">
          <h2 class="section-heading">${escape(skills.title)}</h2>
          <ul class="skill-grid">${skillItems}</ul>
        </div>
      </section>
      <section id="contact" class="cv-section contact">
        <div class="shell section-split contact-inner">
          <h2 class="section-heading">${escape(contact.label)}</h2>
          <div>
            <p class="contact-copy">${escape(contact.body)}</p>
            <ul class="contact-links">${contactLinks}</ul>
          </div>
        </div>
      </section>
    </main>
    <footer class="cv-footer">
      <div class="shell footer-inner">
        <p class="wordmark">${escape(name)}</p>
        <p>${escape(footer.place)}</p>
      </div>
    </footer>`;
}
