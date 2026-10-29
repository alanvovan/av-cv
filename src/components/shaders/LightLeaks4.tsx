import { Blob, ChromaticAberration, FilmGrain, Shader, Swirl } from "shaders/react";
import { palette } from "../../shaders/palette";

type FieldProps = {
  onUnavailable?: () => void;
  frame?: "card" | "hero";
};

export default function LightLeaks4({ onUnavailable, frame = "card" }: FieldProps) {
  const hero = frame === "hero";

  return (
    <Shader
      className="absolute inset-0 h-full w-full"
      toneMapping="aces"
      onUnavailable={onUnavailable}
    >
      <Swirl
        blend={40}
        colorA={palette.ink}
        colorB={palette.surface}
        colorSpace="oklch"
        detail={1.8}
        speed={0.5}
      />
      <Blob
        center={hero ? { x: 0.7, y: 0.42 } : { x: 0.45, y: 0.28 }}
        colorA={palette.accent}
        colorB={palette.paper}
        colorSpace="oklch"
        deformation={1.5}
        highlightColor={palette.paper}
        highlightIntensity={0.6}
        opacity={0.75}
        size={hero ? 0.85 : 0.6}
        softness={3}
        speed={0.8}
      />
      <Blob
        center={hero ? { x: 0.9, y: 0.5 } : { x: 0.75, y: 0.29 }}
        colorA={palette.paper}
        colorB={palette.accent}
        colorSpace="oklch"
        deformation={1.8}
        highlightColor={palette.paper}
        highlightIntensity={0.7}
        opacity={0.65}
        {...(hero ? { size: 0.7 } : {})}
        softness={3.5}
        speed={0.7}
      />
      <ChromaticAberration angle={30} blueOffset={0.6} redOffset={-0.6} strength={0.2} />
      <FilmGrain strength={0.08} />
    </Shader>
  );
}
