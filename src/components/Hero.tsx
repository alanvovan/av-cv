import { useLocale } from "../i18n/LocaleProvider";
import { ShaderField } from "../shaders/ShaderField";
import { PrimaryLink, SecondaryLink } from "./ui";

export function Hero() {
  const { t } = useLocale();

  return (
    <section id="hero" className="relative min-h-svh">
      <ShaderField variant="hero" />
      <div className="relative z-10 mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-5 py-28 md:px-8">
        <div className="max-w-3xl">
          <h1 className="max-w-none text-pretty font-serif text-[clamp(2.75rem,5.4vw,5.25rem)] leading-[0.92] text-ink">
            {t.name}
          </h1>
          <p className="mt-5 max-w-sm text-lg text-muted">{t.role}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PrimaryLink href="#skills">{t.nav.skills}</PrimaryLink>
            <SecondaryLink href="#contact">{t.nav.contact}</SecondaryLink>
          </div>
        </div>
      </div>
    </section>
  );
}
