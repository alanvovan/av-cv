import { useLocale } from "../i18n/LocaleProvider";
import { MaybeLink } from "./ui";

export function Contact() {
  const { t } = useLocale();
  const links = [
    ...t.contact.links.slice(0, 2),
    { label: t.contact.email, href: `mailto:${t.contact.email}` },
    ...t.contact.links.slice(2),
  ];

  return (
    <section id="contact" className="cv-section contact" aria-labelledby="contact-title">
      <div className="shell section-split contact-inner">
        <h2 id="contact-title" className="section-heading">{t.contact.label}</h2>
        <div>
          <p className="contact-copy">{t.contact.body}</p>
          <ul className="contact-links">
            {links.map((link) => (
              <li key={link.label}>
                <MaybeLink href={link.href} className="text-link">{link.label}</MaybeLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
