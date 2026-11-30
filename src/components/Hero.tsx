import { useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useLocale } from "../i18n/LocaleProvider";
import { ShaderField } from "../shaders/ShaderField";
import { PrimaryLink, SecondaryLink } from "./ui";

export function Hero() {
  const { t, locale } = useLocale();
  const reduceMotion = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const motionLabel = locale === "ru"
    ? (paused ? "Включить анимацию" : "Остановить анимацию")
    : (paused ? "Start animation" : "Stop animation");

  return (
    <section id="hero" className="hero">
      <ShaderField variant="hero" paused={paused} onUnavailable={() => setUnavailable(true)} />
      <div className="shell intro">
        <h1>{t.name}</h1>
        <p className="hero-role">{t.role}</p>
        <div className="hero-actions">
          <PrimaryLink href="#skills">{t.nav.skills}</PrimaryLink>
          <SecondaryLink href="#contact">{t.nav.contact}</SecondaryLink>
        </div>
      </div>
      {!reduceMotion && !unavailable && (
        <div className="shell hero-controls">
          <button type="button" className="motion-toggle" onClick={() => setPaused((value) => !value)}>
            {motionLabel}
          </button>
        </div>
      )}
    </section>
  );
}
