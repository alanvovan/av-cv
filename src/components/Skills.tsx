import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { SkillAxis, SkillDiagram } from "../content/cv";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useLocale } from "../i18n/LocaleProvider";

const RINGS = [1, 2, 3, 4, 5] as const;
const SIZE = 640;
const CX = SIZE / 2;
const CY = SIZE / 2;
const OUTER = 168;
const DURATION = 560;

type Point = { x: number; y: number };

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function ease(t: number) {
  return 1 - (1 - t) ** 3;
}

function point(index: number, count: number, radius: number, cx: number, cy: number) {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / count;
  return { x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius };
}

function radiusFor(level: number, outer: number) {
  return ((level - 1) / 4) * outer;
}

function vertices(axes: SkillAxis[]) {
  return axes.map((axis, index) =>
    point(index, axes.length, radiusFor(axis.level, OUTER), CX, CY),
  );
}

function axisAngles(count: number) {
  return Array.from({ length: count }, (_, index) => -Math.PI / 2 + (index * 2 * Math.PI) / count);
}

function unionAngles(from: number, to: number) {
  const angles = [...axisAngles(from), ...axisAngles(to)].sort((left, right) => left - right);
  const unique: number[] = [];
  for (const angle of angles) {
    const previous = unique[unique.length - 1];
    if (previous === undefined || Math.abs(angle - previous) > 1e-4) unique.push(angle);
  }
  if (unique.length > 1 && Math.abs(unique[0] + Math.PI * 2 - unique[unique.length - 1]) < 1e-4) {
    unique.pop();
  }
  return unique;
}

function polarRadius(axes: SkillAxis[], theta: number) {
  const count = axes.length;
  const dx = Math.cos(theta);
  const dy = Math.sin(theta);
  let hit = 0;

  for (let index = 0; index < count; index += 1) {
    const start = point(index, count, radiusFor(axes[index].level, OUTER), 0, 0);
    const next = (index + 1) % count;
    const end = point(next, count, radiusFor(axes[next].level, OUTER), 0, 0);
    const ex = end.x - start.x;
    const ey = end.y - start.y;
    const det = dx * ey - dy * ex;
    if (Math.abs(det) < 1e-8) continue;
    const distance = (start.x * ey - start.y * ex) / det;
    const along = (start.x * dy - start.y * dx) / det;
    if (along >= -1e-4 && along <= 1 + 1e-4 && distance > hit) hit = distance;
  }

  return hit;
}

function mixVertices(from: SkillAxis[], to: SkillAxis[], progress: number) {
  const start = vertices(from);
  const end = vertices(to);
  if (progress <= 0) return start;
  if (progress >= 1) return end;
  if (start.length === end.length) {
    return start.map((vertex, index) => ({
      x: lerp(vertex.x, end[index].x, progress),
      y: lerp(vertex.y, end[index].y, progress),
    }));
  }

  return unionAngles(from.length, to.length).map((theta) => {
    const radius = lerp(polarRadius(from, theta), polarRadius(to, theta), progress);
    return { x: CX + Math.cos(theta) * radius, y: CY + Math.sin(theta) * radius };
  });
}

function pointsAttr(points: Point[]) {
  return points.map((point) => `${point.x},${point.y}`).join(" ");
}

function AxisSet({
  axes,
  spokeOpacity,
  labelOpacity,
}: {
  axes: SkillAxis[];
  spokeOpacity: number;
  labelOpacity: number;
}) {
  if (spokeOpacity <= 0.01 && labelOpacity <= 0.01) return null;
  const count = axes.length;

  return (
    <g className="origin-center">
      {spokeOpacity > 0.01 &&
        axes.map((axis, index) => {
          const end = point(index, count, OUTER, CX, CY);
          return (
            <line
              key={`spoke-${axis.name}`}
              x1={CX}
              y1={CY}
              x2={end.x}
              y2={end.y}
              stroke="currentColor"
              strokeOpacity={0.16 * spokeOpacity}
              className="text-ink"
            />
          );
        })}
      <g style={{ opacity: labelOpacity }}>
        {axes.map((axis, index) => (
          <AxisLabel key={axis.name} axis={axis} index={index} count={count} />
        ))}
      </g>
    </g>
  );
}

function AxisLabel({
  axis,
  index,
  count,
}: {
  axis: SkillAxis;
  index: number;
  count: number;
}) {
  const { x, y } = point(index, count, OUTER + 46, CX, CY);
  const anchor = x < CX - 8 ? "end" : x > CX + 8 ? "start" : "middle";
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="middle"
      className="fill-ink text-[16px]"
      style={{ fontFamily: "Space Grotesk, sans-serif" }}
    >
      {axis.name}
    </text>
  );
}

function Spider({
  from,
  to,
  progress,
}: {
  from: SkillDiagram;
  to: SkillDiagram;
  progress: number;
}) {
  const polygon = mixVertices(from.axes, to.axes, progress);
  const settled = from.id === to.id || progress >= 1;
  const sameCount = from.axes.length === to.axes.length;
  const leavingSpokes = settled || sameCount ? 0 : 1 - progress;
  const enteringSpokes = settled || sameCount ? 1 : progress;
  const leavingLabels = settled ? 0 : progress < 0.5 ? 1 - progress * 2 : 0;
  const enteringLabels = settled ? 1 : progress < 0.5 ? 0 : (progress - 0.5) * 2;

  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="mx-auto w-full max-w-[32rem]" role="img">
      <title>{to.title}</title>
      {RINGS.map((ring) => {
        const radius = radiusFor(ring, OUTER);
        return (
          <circle
            key={ring}
            cx={CX}
            cy={CY}
            r={Math.max(radius, 1.5)}
            fill="none"
            stroke="currentColor"
            strokeOpacity={ring === 5 ? 0.45 : 0.16}
            className="text-ink"
          />
        );
      })}
      <AxisSet axes={from.axes} spokeOpacity={leavingSpokes} labelOpacity={leavingLabels} />
      <AxisSet axes={to.axes} spokeOpacity={enteringSpokes} labelOpacity={enteringLabels} />
      <polygon
        points={pointsAttr(polygon)}
        fill="currentColor"
        fillOpacity={0.12}
        stroke="currentColor"
        strokeLinejoin="miter"
        className="text-ink"
      />
    </svg>
  );
}

function useDiagramMorph(target: SkillDiagram, reduced: boolean) {
  const [from, setFrom] = useState(target);
  const [to, setTo] = useState(target);
  const [progress, setProgress] = useState(1);
  const toRef = useRef(target);

  useEffect(() => {
    if (toRef.current.id === target.id) return;
    const previous = toRef.current;
    toRef.current = target;
    setFrom(previous);
    setTo(target);

    if (reduced) {
      setProgress(1);
      return;
    }

    setProgress(0);
    const started = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const next = ease(Math.min(1, (now - started) / DURATION));
      setProgress(next);
      if (next < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced, target]);

  return { from, to, progress };
}

export function Skills() {
  const { t } = useLocale();
  const reduced = usePrefersReducedMotion();
  const diagrams = t.skills.diagrams;
  const [activeId, setActiveId] = useState(diagrams[0].id);
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});
  const active = diagrams.find((diagram) => diagram.id === activeId) ?? diagrams[0];
  const morph = useDiagramMorph(active, reduced);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const horizontal = event.key === "ArrowRight" || event.key === "ArrowLeft";
    const vertical = event.key === "ArrowDown" || event.key === "ArrowUp";
    if (!horizontal && !vertical) return;
    event.preventDefault();
    const index = diagrams.findIndex((diagram) => diagram.id === active.id);
    const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
    const next = diagrams[(index + step + diagrams.length) % diagrams.length];
    setActiveId(next.id);
    buttons.current[next.id]?.focus();
  }

  return (
    <section id="skills" className="scroll-mt-24 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-serif text-5xl text-ink md:text-6xl">{t.skills.title}</h2>
        <div
          role="group"
          aria-label={t.skills.title}
          className="mt-10 flex flex-wrap gap-x-8 gap-y-3"
          onKeyDown={onKeyDown}
        >
          {diagrams.map((diagram) => {
            const pressed = diagram.id === active.id;
            return (
              <button
                key={diagram.id}
                ref={(node) => {
                  buttons.current[diagram.id] = node;
                }}
                type="button"
                aria-pressed={pressed}
                onClick={() => setActiveId(diagram.id)}
                className={`font-sans text-sm tracking-[0.16em] uppercase motion-safe:transition-colors motion-safe:duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${
                  pressed ? "text-ink" : "text-ink/45 hover:text-ink"
                }`}
              >
                {diagram.title}
              </button>
            );
          })}
        </div>
        <div className="mt-8 text-ink">
          <Spider from={morph.from} to={morph.to} progress={morph.progress} />
          <div className="grid">
            {diagrams.map((diagram) => {
              if (diagram.tags.length === 0) return null;
              const selected = diagram.id === active.id;
              return (
                <ul
                  key={diagram.id}
                  className={`col-start-1 row-start-1 mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted motion-safe:transition-opacity motion-safe:duration-500 ${
                    selected ? "opacity-100" : "opacity-0"
                  }`}
                  inert={!selected}
                  aria-hidden={!selected}
                >
                  {diagram.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
