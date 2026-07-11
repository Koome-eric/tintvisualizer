"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, RefObject } from "react";
import * as THREE from "three";
import { CameraPreset } from "@/lib/funnelStore";

const PRESETS: Record<CameraPreset, { pos: [number, number, number]; look: [number, number, number] }> = {
  front: { pos: [0, 0.6, 5.2], look: [0, 0.3, 0] },
  rear: { pos: [0, 0.6, -5.2], look: [0, 0.3, 0] },
  side: { pos: [5.2, 0.5, 0], look: [0, 0.3, 0] },
  front3q: { pos: [3.6, 1.4, 4.2], look: [0, 0.3, 0] },
  rear3q: { pos: [-3.6, 1.4, -4.2], look: [0, 0.3, 0] },
  top: { pos: [0.01, 6.5, 0.01], look: [0, 0, 0] },
  driver: { pos: [-0.5, 0.85, 0.3], look: [0, 0.7, 2.2] },
  passenger: { pos: [0.5, 0.85, 0.3], look: [0, 0.7, 2.2] },
  dashboard: { pos: [0, 0.8, 0.9], look: [0, 0.6, 3] },
};

const ANIM_DURATION = 0.8; // seconds

/**
 * Animates the camera to a named preset over a short, fixed duration, then
 * gets out of the way completely so OrbitControls owns the camera for free
 * mouse/touch orbiting until the next preset button is pressed.
 */
export function CameraRig({ preset, controlsRef }: { preset: CameraPreset; controlsRef: RefObject<any> }) {
  const { camera } = useThree();
  const prevPreset = useRef<CameraPreset | null>(null);
  const anim = useRef({
    active: false,
    t: 0,
    fromPos: new THREE.Vector3(),
    fromTarget: new THREE.Vector3(),
    toPos: new THREE.Vector3(),
    toTarget: new THREE.Vector3(),
  });

  useEffect(() => {
    if (prevPreset.current === preset) return;
    prevPreset.current = preset;
    const p = PRESETS[preset];
    const a = anim.current;
    a.fromPos.copy(camera.position);
    a.fromTarget.copy(controlsRef.current?.target ?? new THREE.Vector3(0, 0.3, 0));
    a.toPos.set(...p.pos);
    a.toTarget.set(...p.look);
    a.t = 0;
    a.active = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset]);

  useFrame((_, delta) => {
    const a = anim.current;
    if (!a.active) return;
    a.t = Math.min(1, a.t + delta / ANIM_DURATION);
    const ease = 1 - Math.pow(1 - a.t, 3);

    camera.position.lerpVectors(a.fromPos, a.toPos, ease);
    const target = new THREE.Vector3().lerpVectors(a.fromTarget, a.toTarget, ease);

    if (controlsRef.current) {
      controlsRef.current.target.copy(target);
      controlsRef.current.update();
    } else {
      camera.lookAt(target);
    }

    if (a.t >= 1) a.active = false;
  });

  return null;
}
