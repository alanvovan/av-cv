import { DisplacementMap, DotGrid, Satin, Shader } from "shaders/react";
import { palette } from "../../shaders/palette";

type FieldProps = {
  onUnavailable?: () => void;
};

export default function SilkCurtain4({ onUnavailable }: FieldProps) {
  return (
    <Shader
      className="absolute inset-0 h-full w-full"
      toneMapping="aces"
      onUnavailable={onUnavailable}
    >
      <Satin
        id="idmv12gmafe4lcavhxn"
        anisotropy={0}
        bloom={1}
        breeze={0.21}
        color={palette.surface}
        fiberAngle={0}
        foldCount={3}
        foldDepth={1}
        foldWidth={0.4}
        gloss={0.12}
        highlightColor={palette.accent}
        lightAngle={186}
        pinning={1}
        seed={70}
        sheen={0.08}
        speed={4}
        weave={0}
      />
      <DotGrid blendMode="linearDodge" density={28} dotSize={0.09} opacity={0.07} />
      <DisplacementMap amount={0.06} channelMode="directional" source="idmv12gmafe4lcavhxn" />
    </Shader>
  );
}
