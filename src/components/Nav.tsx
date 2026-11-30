import { useEffect, useState } from "react";
import { useLocale } from "../i18n/LocaleProvider";
import { LanguageToggle } from "./LanguageToggle";

const sectionIds = ["hero", "about", "experience", "projects", "skills", "contact"] as const;

export function Nav() {
  const { t, locale } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<(typeof sectionIds)[number]>("hero");
  const links = [
    { href: "#about", id: "about" as const, label: t.nav.about },
    { href: "#experience", id: "experience" as const, label: t.nav.experience },
    { href: "#projects", id: "projects" as const, label: t.nav.projects },
    { href: "#skills", id: "skills" as const, label: t.nav.skills },
    { href: "#contact", id: "contact" as const, label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const marker = atBottom ? document.documentElement.scrollHeight : window.scrollY + 120;
      let current: (typeof sectionIds)[number] = "hero";
      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= marker) current = id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, []);

  return (
    <header className="cv-header" data-scrolled={scrolled}>
      <div className="shell header-inner">
        <a href="#hero" className="wordmark">{t.name}</a>
        <nav aria-label={locale === "ru" ? "Разделы" : "Sections"} className="header-links">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              aria-current={active === link.id ? "location" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-language">
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
