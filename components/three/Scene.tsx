"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, MeshReflectorMaterial, OrbitControls } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { CarModel } from "./CarModel";
import { RealCarModel } from "./RealCarModel";
import { CameraRig } from "./CameraRig";
import { CameraPreset, Environment as EnvId } from "@/lib/funnelStore";
import { TintState } from "@/lib/tintPresets";

const ENV_PRESET_MAP: Record<EnvId, "studio" | "warehouse" | "park" | "sunset" | "night"> = {
  studio: "studio",
  showroom: "warehouse",
  daylight: "park",
  sunset: "sunset",
  night: "night",
};

// Light, neutral backdrop so tinted glass reads clearly against it instead
// of disappearing into a dark scene. Kept slightly warm (cream) rather than
// pure white so the car's own shadows/reflections still have some contrast.
const BACKDROP = "#f4f1ea";
const SHOWROOM_WALL = "#e8ece9";
const SHOWROOM_SIDE_WALL = "#eef0eb";
const SHOWROOM_CEILING = "#f5f5f2";

function ShowroomBackdrop() {
  return (
    <group>
      <mesh position={[0, 2.5, -6.2]} receiveShadow>
        <boxGeometry args={[18, 6, 0.2]} />
        <meshStandardMaterial color={SHOWROOM_WALL} roughness={0.9} metalness={0.02} />
      </mesh>

      <mesh position={[0, 2.5, 6.2]} receiveShadow>
        <boxGeometry args={[18, 6, 0.2]} />
        <meshStandardMaterial color={SHOWROOM_SIDE_WALL} roughness={0.9} metalness={0.02} />
      </mesh>

      <mesh position={[-9.1, 2.5, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[12.4, 6, 0.2]} />
        <meshStandardMaterial color={SHOWROOM_SIDE_WALL} roughness={0.9} metalness={0.02} />
      </mesh>

      <mesh position={[9.1, 2.5, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[12.4, 6, 0.2]} />
        <meshStandardMaterial color={SHOWROOM_SIDE_WALL} roughness={0.9} metalness={0.02} />
      </mesh>

      <mesh position={[0, 5.8, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
        <boxGeometry args={[18, 12.4, 0.2]} />
        <meshStandardMaterial color={SHOWROOM_CEILING} roughness={0.95} metalness={0.01} />
      </mesh>
    </group>
  );
}

export function Scene({
  paintColor,
  tint,
  cameraPreset,
  environment,
  filePath,
}: {
  paintColor: string;
  tint: TintState;
  cameraPreset: CameraPreset;
  environment: EnvId;
  filePath?: string | null;
}) {
  const carRef = useRef<THREE.Group>(null);
  const controlsRef = useRef<any>(null);

  return (
    <Canvas
      shadows
      camera={{ fov: 40, position: [3.6, 1.4, 4.2] }}
      dpr={[1, 2]}
      style={{ touchAction: "none" }}
    >
      <color attach="background" args={[BACKDROP]} />
      <fog attach="fog" args={[BACKDROP, 14, 30]} />

      <Suspense fallback={null}>
        <ShowroomBackdrop />
        <ambientLight intensity={0.55} />
        <directionalLight
          position={[4, 6, 3]}
          intensity={1.2}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <spotLight
          position={[0, 4.8, -2.8]}
          angle={0.42}
          penumbra={0.28}
          intensity={32}
          color="#ffe8b5"
          castShadow
        />
        <spotLight
          position={[0, 4.8, 2.8]}
          angle={0.38}
          penumbra={0.22}
          intensity={24}
          color="#fefefe"
          castShadow
        />
        <pointLight position={[0, 3.2, 0]} intensity={0.8} color="#ffffff" />

        {filePath ? (
          <RealCarModel filePath={filePath} paintColor={paintColor} tint={tint} />
        ) : (
          <CarModel ref={carRef} paintColor={paintColor} tint={tint} />
        )}

        {/* Ground sits at y=0 to match useTintedVehicle's auto-fit, which
            always places the model's own lowest point at y=0 — this is what
            was causing the car to look like it was floating above the floor. */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position-y={0} receiveShadow>
          <planeGeometry args={[60, 60]} />
          <MeshReflectorMaterial
            blur={[280, 90]}
            resolution={1024}
            mixBlur={1}
            mixStrength={25}
            roughness={1}
            depthScale={1.1}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.3}
            color="#dedad0"
            metalness={0.4}
            mirror={0}
          />
        </mesh>

        <ContactShadows position={[0, 0.002, 0]} opacity={0.45} scale={12} blur={2} far={2} />
      </Suspense>

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.1}
        minDistance={1.8}
        maxDistance={10}
        minPolarAngle={0.1}
        maxPolarAngle={Math.PI / 2 - 0.02}
      />
      <CameraRig preset={cameraPreset} controlsRef={controlsRef} />
    </Canvas>
  );
}
