import { ParticleField, Shader, SolidColor, Strands, TimeTrail } from "shaders/react";
import { palette } from "../../shaders/palette";

type FieldProps = {
  onUnavailable?: () => void;
};

export default function HorizonDrift({ onUnavailable }: FieldProps) {
  return (
    <Shader
      className="absolute inset-0 h-full w-full"
      toneMapping="aces"
      onUnavailable={onUnavailable}
    >
      <SolidColor color={palette.ink} />
      <TimeTrail tint={palette.accent} tintMode="color" trailLength={0.29} zoom={0.98}>
        <Strands
          amplitude={0.8}
          colorSpeed={0.75}
          end={{ x: 1, y: 0.8 }}
          frequency={0.55}
          lineCount={6}
          lineWidth={0.3}
          softness={0.35}
          speed={0.22}
          spread={0.1}
          start={{ x: 0, y: 0.8 }}
          stops={[
            { color: palette.accent, position: 0 },
            { color: palette.ink, position: 0.4381 },
            { color: palette.surface, position: 0.67 },
            { color: palette.accent, position: 1 },
          ]}
        />
        <ParticleField
          count={19500}
          cursorRadius={0.34}
          cursorStrength={0.33}
          depth={0.21}
          depthShading={0.46}
          offsetY={0.02}
          particleSize={0.34}
          rotationX={{
            mode: "ping-pong",
            type: "auto-animate",
            speed: 0.15,
            easing: "sine",
            outputMax: 7,
            outputMin: -7,
          }}
          wobble={0}
          zoom={1.19}
        />
      </TimeTrail>
    </Shader>
  );
}
