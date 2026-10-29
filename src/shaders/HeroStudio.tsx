import { useEffect, useState } from "react";
import { ChromaticAberration, Hologram, Shader, StudioBackground } from "shaders/react";
import { palette } from "./palette";

function useNarrow() {
  const [narrow, setNarrow] = useState(() => window.matchMedia("(max-width: 767px)").matches);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const onChange = () => setNarrow(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return narrow;
}

export default function HeroStudio({ onUnavailable }: { onUnavailable?: () => void }) {
  const narrow = useNarrow();

  return (
    <Shader
      className="absolute inset-0 h-full w-full"
      toneMapping="aces"
      onUnavailable={onUnavailable}
    >
      <StudioBackground
        color={palette.gallery}
        keyColor={palette.paper}
        fillColor={palette.gallery}
        backColor={palette.surface}
        keyIntensity={0}
        keySoftness={92}
        fillIntensity={0}
        fillSoftness={95}
        fillAngle={80}
        backIntensity={0}
        backSoftness={90}
        brightness={100}
        vignette={0}
        center={{ x: 0.5, y: 0.5 }}
        lightTarget={0}
        wallCurvature={0}
        ambientIntensity={0}
        ambientSpeed={0}
      />
      <Hologram
        shape={{ type: "torus3D", radius: 0.28, tube: 0.09, rotX: 58, rotY: 18, rotZ: 0 }}
        center={{ x: narrow ? 0.86 : 0.74, y: narrow ? 0.72 : 0.48 }}
        scale={narrow ? 0.48 : 1.15}
        color={palette.paper}
        brightness={2.2}
        fill={0.38}
        edgeGlow={1.15}
        edgeSoftness={0.05}
        depthLines={0.9}
        depthScale={30}
        scanlines={0.18}
        scanlineScale={150}
        distortion={0.14}
        grain={0.22}
        flicker={0.05}
        speed={0.55}
      />
      <ChromaticAberration strength={0.18} angle={12} redOffset={0.003} greenOffset={0} blueOffset={0.004} />
    </Shader>
  );
}
