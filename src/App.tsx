import { useEffect, type ReactNode } from "react";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { LocaleProvider, useLocale } from "./i18n/LocaleProvider";

function InitialSectionScroll() {
  useEffect(() => {
    const path = window.location.pathname.replace(/\/+$/, "") || "/";
    if (path === "/skills" || path === "/contact") {
      window.history.replaceState(null, "", `/#${path.slice(1)}`);
    }

    const section = document.getElementById(window.location.hash.slice(1));
    if (!section) return;

    const frame = requestAnimationFrame(() => section.scrollIntoView({ behavior: "instant" }));
    return () => cancelAnimationFrame(frame);
  }, []);

  return null;
}

function Frame({ children }: { children: ReactNode }) {
  const { locale } = useLocale();

  return (
    <div className="cv-page">
      <a
        href="#content"
        className="action action-primary skip-link"
      >
        {locale === "ru" ? "К содержанию" : "Skip to content"}
      </a>
      <Nav />
      <main id="content" tabIndex={-1}>{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LocaleProvider>
      <InitialSectionScroll />
      <Frame>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </Frame>
    </LocaleProvider>
  );
}
