---
name: cv-visual-system
description: Keeps the CV site visually consistent across sections. Use when editing this portfolio, adding a section, or changing color, type, motion, glass, CTA, or WebGPU shaders in the CV project.
---

# CV visual system

One picture: a gallery-white studio, dark ink type, a holographic mark on the hero and a cursor-dot trail on contact. New UI copies an existing page. Text stays HTML on top of the canvas.

Shader structure, props, and new effects follow the official skill at `.agents/skills/shaders/SKILL.md`. Do not invent prop names. Do not rebuild effects from MeshGradient.

## Tokens

Use these exact values in [src/index.css](src/index.css) and [src/shaders/palette.ts](src/shaders/palette.ts). Change both files together.

- Gallery `#f4f2ee` — page and cyclorama
- Ink `#161513` — text, buttons, trail dots
- Paper `#f7f6f3` — holographic mark
- Surface `#ebe8e2` — studio wash
- Muted `#6e6a64` — secondary text

Type: Instrument Serif for headings, Space Grotesk for UI. No second accent hue, no glass, no CSS gradients, no cards.

## Pages

One page. Sections stack in order: hero, experience, skills, contact. Navigation scrolls to `#experience`, `#skills`, and `#contact`. The hero buttons scroll to `#skills` and `#contact`. The name returns to `#hero`. Name, role, email, links, and city stay as bracketed placeholders in [src/content/cv.ts](src/content/cv.ts). Edit both `ru` and `en`. Skill names are not translated. Do not add an about page or product write-ups.

The navigation is type over the page. After scroll it picks up a flat gallery fill, without blur. The link for the section in view is ink; the other stays muted. Hero buttons use the existing skills and contact labels.

## Shaders

- Hero: [HeroStudio.tsx](src/shaders/HeroStudio.tsx) — `StudioBackground`, a translucent `Hologram` torus with depth lines, and a light `ChromaticAberration`
- Contact: [ContactTrail.tsx](src/shaders/ContactTrail.tsx) — the cursor-trail-contact stack: hidden `DotGrid` sized by `ChromaFlow`, a dark `LinearGradient`, a white gradient masked by the dots, `CursorRipples`, and light `FilmGrain`. Text stays HTML, in paper, over the canvas.

`ShaderField` picks the field. Each field owns its `Shader`, with `className="absolute inset-0 h-full w-full"` and `toneMapping="aces"`. `prefers-reduced-motion` and `onUnavailable` use the flat `.field-*` fills in [src/index.css](src/index.css).

Older preset files in `src/components/shaders` and `shaders.lock.json` stay installed. Do not delete them.

## Do not

- Add Three.js, a blog, auth, or a second accent color
- Put readable text inside a shader `Text` layer
- Invent biography outside `cv.ts`
