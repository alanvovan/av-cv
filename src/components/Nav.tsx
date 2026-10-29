import { useEffect, useState } from "react";
import { useLocale } from "../i18n/LocaleProvider";
import { LanguageToggle } from "./LanguageToggle";

const sectionIds = ["hero", "experience", "skills", "contact"] as const;

export function Nav() {
  const { t, locale } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<(typeof sectionIds)[number]>("hero");
  const links = [
    { href: "#experience", id: "experience" as const, label: t.nav.experience },
    { href: "#skills", id: "skills" as const, label: t.nav.skills },
    { href: "#contact", id: "contact" as const, label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const marker = window.scrollY + 96;
      let current: (typeof sectionIds)[number] = "hero";
      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= marker) current = id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? "bg-gallery" : ""
      }`}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 px-5 py-5 md:grid-cols-[auto_1fr_auto] md:px-8">
        <a
          href="#hero"
          className="min-w-0 justify-self-start truncate font-serif text-lg text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          {t.name}
        </a>
        <nav
          aria-label={locale === "ru" ? "Разделы" : "Sections"}
          className="col-span-2 row-start-2 flex flex-wrap gap-x-6 gap-y-2 text-sm md:col-span-1 md:col-start-2 md:row-start-1 md:justify-center"
        >
          {links.map((link) => {
            const current = active === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={current ? "true" : undefined}
                className={`transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${
                  current ? "text-ink" : "text-ink/55 hover:text-ink"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
        <div className="col-start-2 row-start-1 flex justify-end md:col-start-3">
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
