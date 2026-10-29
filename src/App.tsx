import { useEffect, type ReactNode } from "react";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Skills } from "./components/Skills";
import { LocaleProvider, useLocale } from "./i18n/LocaleProvider";

function LegacySectionRedirect() {
  useEffect(() => {
    const path = window.location.pathname.replace(/\/+$/, "") || "/";
    if (path !== "/skills" && path !== "/contact") return;
    const id = path.slice(1);
    window.history.replaceState(null, "", `/#${id}`);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView();
    });
  }, []);

  return null;
}

function Frame({ children }: { children: ReactNode }) {
  const { t } = useLocale();

  return (
    <div className="bg-gallery font-sans text-ink antialiased">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        {t.nav.skills}
      </a>
      <Nav />
      <main id="content">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LocaleProvider>
      <LegacySectionRedirect />
      <Frame>
        <Hero />
        <Experience />
        <Skills />
        <Contact />
      </Frame>
    </LocaleProvider>
  );
}
