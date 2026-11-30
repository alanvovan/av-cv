import { lazy, Suspense, useEffect, useRef, useState } from "react";
import terrain from "../assets/conference-terrain.webp";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export type ShaderVariant = "hero" | "contact";

const presets = {
  hero: lazy(() => import("./HeroStudio")),
  contact: lazy(() => import("./ContactTrail")),
} as const;

export function ShaderField({
  variant,
  paused = false,
  onUnavailable,
}: {
  variant: ShaderVariant;
  paused?: boolean;
  onUnavailable?: () => void;
}) {
  const field = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [inView, setInView] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const Preset = presets[variant];

  useEffect(() => {
    const element = field.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.05,
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={field} className={`hero-field field-${variant}`} aria-hidden="true">
      {variant === "hero" && (
        <img src={terrain} width="1520" height="920" alt="" fetchPriority="high" className="hero-still" />
      )}
      {inView && !paused && !reduced && !unavailable && (
        <Suspense fallback={null}>
          <Preset
            onUnavailable={() => {
              setUnavailable(true);
              onUnavailable?.();
            }}
          />
        </Suspense>
      )}
    </div>
  );
}
