"use client";

/**
 * PLACEHOLDER VEHICLE
 * -----------------------------------------------------------------------
 * This is a procedurally built stand-in car — there is no network access
 * available to source real manufacturer GLB assets, and manufacturer-
 * accurate car models are typically trademark/license restricted for
 * commercial use anyway (see project notes).
 *
 * The mesh names below (Body, Wheel_*, Windshield, FrontLeftGlass,
 * FrontRightGlass, RearLeftGlass, RearRightGlass, RearGlass, Sunroof,
 * Interior, Headlight_*, Taillight_*, Mirror_*) match exactly what a real
 * GLTFJSX-generated model should expose. To swap in a licensed vehicle:
 *   1. Export a GLB with these same mesh/node names (or close equivalents)
 *   2. Run it through `npx gltfjsx@latest yourcar.glb`
 *   3. Replace the contents of this component with the generated JSX,
 *      keeping the same prop contract (paintColor, tint, and the ref forward)
 * Every slider, camera preset, and material system in the rest of the app
 * will keep working unmodified.
 * -----------------------------------------------------------------------
 */

import { forwardRef, useMemo } from "react";
import * as THREE from "three";
import { TintState, vltToGlassParams } from "@/lib/tintPresets";

function GlassPane({
  name,
  args,
  position,
  rotation,
  vlt,
}: {
  name: string;
  args: [number, number, number];
  position: [number, number, number];
  rotation?: [number, number, number];
  vlt: number;
}) {
  const params = vltToGlassParams(vlt);
  return (
    <mesh name={name} position={position} rotation={rotation} castShadow>
      <boxGeometry args={args} />
      <meshPhysicalMaterial
        color={params.color}
        transmission={params.transmission}
        opacity={params.opacity}
        transparent
        roughness={0.05}
        metalness={0}
        thickness={0.05}
        clearcoat={1}
        ior={1.5}
      />
    </mesh>
  );
}

export const CarModel = forwardRef<THREE.Group, { paintColor: string; tint: TintState }>(
  function CarModel({ paintColor, tint }, ref) {
    const paint = useMemo(
      () =>
        new THREE.MeshPhysicalMaterial({
          color: paintColor,
          metalness: 0.6,
          roughness: 0.28,
          clearcoat: 1,
          clearcoatRoughness: 0.08,
          envMapIntensity: 1.1,
        }),
      [paintColor]
    );

    const wheelPositions: [number, number, number][] = [
      [-0.95, -0.32, 1.55],
      [0.95, -0.32, 1.55],
      [-0.95, -0.32, -1.55],
      [0.95, -0.32, -1.55],
    ];

    return (
      <group ref={ref} name="Vehicle" dispose={null}>
        {/* BODY: lower shell + cabin, single logical "Body" group */}
        <group name="Body">
          <mesh position={[0, -0.05, 0]} material={paint} castShadow receiveShadow>
            <boxGeometry args={[2.05, 0.55, 4.2]} />
          </mesh>
          <mesh position={[0, 0.28, -0.15]} material={paint} castShadow receiveShadow>
            <boxGeometry args={[1.85, 0.5, 2.3]} />
          </mesh>
          {/* front hood taper */}
          <mesh position={[0, 0.02, 1.85]} material={paint} castShadow>
            <boxGeometry args={[1.9, 0.35, 0.9]} />
          </mesh>
          {/* rear deck */}
          <mesh position={[0, 0.05, -1.9]} material={paint} castShadow>
            <boxGeometry args={[1.9, 0.4, 0.75]} />
          </mesh>
        </group>

        {/* INTERIOR (visible faintly through tinted glass) */}
        <mesh name="Interior" position={[0, 0.1, -0.15]}>
          <boxGeometry args={[1.6, 0.35, 2.1]} />
          <meshStandardMaterial color="#15161c" roughness={0.9} />
        </mesh>

        {/* GLASS ZONES */}
        <GlassPane
          name="Windshield"
          args={[1.7, 0.55, 0.06]}
          position={[0, 0.42, 1.0]}
          rotation={[-0.55, 0, 0]}
          vlt={tint.windshield}
        />
        <GlassPane
          name="RearGlass"
          args={[1.7, 0.5, 0.06]}
          position={[0, 0.42, -1.35]}
          rotation={[0.6, 0, 0]}
          vlt={tint.rearWindshield}
        />
        <GlassPane
          name="FrontLeftGlass"
          args={[0.06, 0.32, 1.0]}
          position={[-0.92, 0.32, 0.35]}
          vlt={tint.frontWindow}
        />
        <GlassPane
          name="FrontRightGlass"
          args={[0.06, 0.32, 1.0]}
          position={[0.92, 0.32, 0.35]}
          vlt={tint.frontWindow}
        />
        <GlassPane
          name="RearLeftGlass"
          args={[0.06, 0.32, 0.95]}
          position={[-0.92, 0.32, -0.75]}
          vlt={tint.rearWindow}
        />
        <GlassPane
          name="RearRightGlass"
          args={[0.06, 0.32, 0.95]}
          position={[0.92, 0.32, -0.75]}
          vlt={tint.rearWindow}
        />
        <GlassPane
          name="Sunroof"
          args={[1.2, 0.05, 1.3]}
          position={[0, 0.545, -0.15]}
          vlt={tint.sunroof}
        />

        {/* WHEELS */}
        {wheelPositions.map((pos, i) => (
          <group key={i} name={`Wheel_${i}`} position={pos} rotation={[0, 0, Math.PI / 2]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.36, 0.36, 0.26, 32]} />
              <meshStandardMaterial color="#0d0e12" roughness={0.6} metalness={0.2} />
            </mesh>
            <mesh position={[0, 0, 0]}>
              <cylinderGeometry args={[0.19, 0.19, 0.27, 16]} />
              <meshStandardMaterial color="#c7ccd8" roughness={0.25} metalness={0.9} />
            </mesh>
          </group>
        ))}

        {/* HEADLIGHTS */}
        <mesh name="Headlight_L" position={[-0.65, 0.05, 2.09]}>
          <boxGeometry args={[0.35, 0.14, 0.05]} />
          <meshStandardMaterial color="#eaf2ff" emissive="#8fb4ff" emissiveIntensity={0.6} />
        </mesh>
        <mesh name="Headlight_R" position={[0.65, 0.05, 2.09]}>
          <boxGeometry args={[0.35, 0.14, 0.05]} />
          <meshStandardMaterial color="#eaf2ff" emissive="#8fb4ff" emissiveIntensity={0.6} />
        </mesh>

        {/* TAILLIGHTS */}
        <mesh name="Taillight_L" position={[-0.65, 0.1, -2.09]}>
          <boxGeometry args={[0.35, 0.14, 0.05]} />
          <meshStandardMaterial color="#3a0508" emissive="#ff2d3d" emissiveIntensity={0.7} />
        </mesh>
        <mesh name="Taillight_R" position={[0.65, 0.1, -2.09]}>
          <boxGeometry args={[0.35, 0.14, 0.05]} />
          <meshStandardMaterial color="#3a0508" emissive="#ff2d3d" emissiveIntensity={0.7} />
        </mesh>

        {/* MIRRORS */}
        <mesh name="Mirror_L" position={[-1.05, 0.32, 0.85]} material={paint}>
          <boxGeometry args={[0.12, 0.1, 0.22]} />
        </mesh>
        <mesh name="Mirror_R" position={[1.05, 0.32, 0.85]} material={paint}>
          <boxGeometry args={[0.12, 0.1, 0.22]} />
        </mesh>
      </group>
    );
  }
);
