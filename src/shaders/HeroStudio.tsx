import { DotGrid, LinearGradient, LiquidMetal, Prism, Shader, SolidColor, Surface3D } from "shaders/react";

const colors = {
  ground: "#080808",
  light: "#ffffff",
  dark: "#000000",
  metal: "#1f1f1f",
};

const horizon = "conference-horizon";
const metalShape = JSON.stringify({
  type: "metaballs3D",
  ballRadius: 0.1,
  spread: 0.29,
  blend: 0.325,
  speed: 1,
  rotX: 0,
  rotY: 0,
  rotZ: 0,
});

export default function HeroStudio({ onUnavailable }: { onUnavailable?: () => void }) {
  return (
    <Shader className="absolute inset-0 h-full w-full" toneMapping="aces" onUnavailable={onUnavailable}>
      <SolidColor color={colors.ground} />
      <Surface3D
        amplitude={0.31}
        cursorIntensity={0.83}
        edgePinning={0.4}
        farCutoff={0.12}
        frequency={1.8}
        height={0.31}
        highlights={6}
        lighting={29}
        lightX={-0.8}
        lightY={-0.95}
        octaves={1}
        tilt={73}
        zoom={1.1}
      >
        <DotGrid
          density={57}
          dotSize={{
            type: "map",
            source: horizon,
            channel: "luminance",
            inputMin: 0,
            inputMax: 1,
            outputMin: 0,
            outputMax: 0.21,
            curve: 0.2,
          }}
          speed={0.91}
        />
      </Surface3D>
      <Prism
        endFalloff={0.44}
        intensity={0.24}
        position={{ x: 1.01, y: 1.23 }}
        saturation={0.79}
        softness={0.001}
        speed={0.16}
        splitPosition={{ x: 0.99, y: 1.11 }}
        spread={3}
        startFalloff={0.64}
      />
      <LinearGradient
        id={horizon}
        colorSpace="oklab"
        start={{ x: 0.5, y: 1.01 }}
        end={{ x: 0.5, y: 0.15 }}
        stops={[
          { color: colors.light, position: 0 },
          { color: colors.dark, position: 1 },
        ]}
        visible={false}
      />
      <LiquidMetal
        center={{ x: 0.5, y: 0.45 }}
        lightColor={colors.metal}
        ripple={5.31}
        scale={1.17}
        shape={metalShape}
        shapeType="metaballs3D"
        turbulence={0.37}
      />
    </Shader>
  );
}
