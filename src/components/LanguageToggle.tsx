import { useLayoutEffect, useRef, useState } from "react";
import type { Locale } from "../content/cv";
import { useLocale } from "../i18n/LocaleProvider";

const locales: Locale[] = ["ru", "en"];

export function LanguageToggle() {
  const { locale, setLocale, t } = useLocale();
  const groupRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const [placed, setPlaced] = useState(false);

  useLayoutEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    const measure = () => {
      const button = group.querySelector<HTMLButtonElement>(`[data-locale="${locale}"]`);
      if (!button) return;
      setPill({
        x: button.offsetLeft,
        y: button.offsetTop,
        width: button.offsetWidth,
        height: button.offsetHeight,
      });
      setPlaced(true);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(group);
    return () => observer.disconnect();
  }, [locale]);

  return (
    <div
      ref={groupRef}
      role="group"
      aria-label={t.languageLabel}
      className="relative inline-flex rounded-full border border-ink/15 p-0.5 text-xs tracking-wide"
    >
      <span
        aria-hidden
        className={`pointer-events-none absolute top-0 left-0 rounded-full bg-ink ${placed ? "locale-pill" : ""}`}
        style={{
          width: pill.width,
          height: pill.height,
          transform: `translate3d(${pill.x}px, ${pill.y}px, 0)`,
        }}
      />
      {locales.map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            data-locale={code}
            aria-pressed={active}
            onClick={() => setLocale(code)}
            className={`relative z-10 rounded-full px-2.5 py-1 font-medium motion-safe:transition-colors motion-safe:duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
              active ? "text-paper" : "text-muted hover:text-ink"
            }`}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
