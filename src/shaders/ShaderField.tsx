import { useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import ContactTrail from "./ContactTrail";
import HeroStudio from "./HeroStudio";

export type ShaderVariant = "hero" | "contact";

const fallbackClass: Record<ShaderVariant, string> = {
  hero: "field-hero",
  contact: "field-contact",
};

const presets = {
  hero: HeroStudio,
  contact: ContactTrail,
} as const;

export function ShaderField({ variant }: { variant: ShaderVariant }) {
  const reduced = usePrefersReducedMotion();
  const [unavailable, setUnavailable] = useState(false);
  const showFallback = reduced || unavailable;
  const Preset = presets[variant];

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {showFallback ? (
        <div className={`absolute inset-0 ${fallbackClass[variant]}`} />
      ) : (
        <Preset onUnavailable={() => setUnavailable(true)} />
      )}
    </div>
  );
}
