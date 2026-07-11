"use client";

import { useGLTF } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { TintState, vltToGlassParams } from "@/lib/tintPresets";
import { classifyMaterial, glassZoneFor, isPaintCandidateForFallback } from "@/lib/materialHeuristics";

const TARGET_LENGTH = 4.3; // meters — normalizes wildly different source scales/units

function autoFit(root: THREE.Object3D) {
  const box1 = new THREE.Box3().setFromObject(root);
  const size = new THREE.Vector3();
  box1.getSize(size);
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const scale = TARGET_LENGTH / maxDim;
  root.scale.setScalar(scale);
  root.updateMatrixWorld(true);

  const box2 = new THREE.Box3().setFromObject(root);
  const center = new THREE.Vector3();
  box2.getCenter(center);
  // Sit exactly on y = 0 and centered on x/z — this is what the scene floor
  // and shadow are aligned to, regardless of a model's original origin/units.
  root.position.set(-center.x, -box2.min.y, -center.z);
  root.updateMatrixWorld(true);
}

function triArea(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) {
  const ab = new THREE.Vector3().subVectors(b, a);
  const ac = new THREE.Vector3().subVectors(c, a);
  return ab.cross(ac).length() * 0.5;
}

/**
 * Sums approximate surface area per material name across the whole model.
 * Used only as a one-time, per-model fallback for identifying "the body
 * paint material" when no material name gives us a naming hint at all.
 */
function computeMaterialAreas(root: THREE.Object3D): Map<string, number> {
  const areas = new Map<string, number>();
  const a = new THREE.Vector3(),
    b = new THREE.Vector3(),
    c = new THREE.Vector3();

  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    const geom = obj.geometry as THREE.BufferGeometry;
    const pos = geom.attributes.position;
    if (!pos) return;
    const index = geom.index;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];

    const sumRange = (start: number, count: number, matName: string) => {
      let sum = 0;
      for (let i = start; i < start + count; i += 3) {
        const ia = index ? index.getX(i) : i;
        const ib = index ? index.getX(i + 1) : i + 1;
        const ic = index ? index.getX(i + 2) : i + 2;
        a.fromBufferAttribute(pos, ia);
        b.fromBufferAttribute(pos, ib);
        c.fromBufferAttribute(pos, ic);
        sum += triArea(a, b, c);
      }
      areas.set(matName, (areas.get(matName) ?? 0) + sum);
    };

    const totalCount = index ? index.count : pos.count;
    if (geom.groups && geom.groups.length && mats.length > 1) {
      for (const g of geom.groups) {
        const mat = mats[g.materialIndex ?? 0];
        sumRange(g.start, g.count, mat?.name || obj.name);
      }
    } else {
      sumRange(0, totalCount, mats[0]?.name || obj.name);
    }
  });

  return areas;
}

/** Returns the set of material names to treat as "body paint" for this model. */
function computePaintMaterialNames(root: THREE.Object3D): Set<string> {
  const areas = computeMaterialAreas(root);
  const names = [...areas.keys()];

  const keywordMatches = names.filter((n) => classifyMaterial(n) === "paint");
  if (keywordMatches.length > 0) return new Set(keywordMatches);

  // No naming hint anywhere in this model — fall back to whichever
  // material(s) cover the most surface area, excluding obvious non-body
  // parts (glass, tires, chrome, interior, etc.).
  const candidates = names
    .filter((n) => isPaintCandidateForFallback(n))
    .map((n) => [n, areas.get(n) ?? 0] as const)
    .sort((x, y) => y[1] - x[1]);

  if (candidates.length === 0) return new Set();
  const top = candidates[0][1];
  return new Set(candidates.filter(([, area]) => area >= top * 0.6).slice(0, 2).map(([n]) => n));
}

function tintOneMaterial(
  mat: THREE.Material,
  name: string,
  isPaint: boolean,
  paintColor: string,
  tint: TintState
): THREE.Material {
  const cls = classifyMaterial(name);
  if (!isPaint && cls !== "glass") return mat; // leave untouched — chrome, tires, interior, etc.

  const cloned = mat.clone() as THREE.MeshStandardMaterial & Partial<THREE.MeshPhysicalMaterial>;

  if (isPaint) {
    cloned.color = new THREE.Color(paintColor);
  } else {
    const zone = glassZoneFor(name);
    const params = vltToGlassParams(tint[zone]);
    cloned.color = new THREE.Color(params.color);
    cloned.transparent = true;
    cloned.opacity = params.opacity;
    if ("transmission" in cloned) cloned.transmission = params.transmission;
    if ("ior" in cloned) cloned.ior = 1.5;
  }
  return cloned;
}

/**
 * Loads a GLTF/GLB by URL, clones it (so multiple instances / hot-reloads
 * never mutate the cached original), auto-fits it to a consistent size and
 * ground position, and re-applies paint/tint materials whenever they change.
 */
export function useTintedVehicle(url: string, paintColor: string, tint: TintState) {
  const { scene } = useGLTF(url);

  const { clone, paintNames } = useMemo(() => {
    const c = scene.clone(true);
    autoFit(c);
    const names = computePaintMaterialNames(c);
    return { clone: c, paintNames: names };
  }, [scene]);

  useEffect(() => {
    clone.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      if (Array.isArray(obj.material)) {
        obj.material = obj.material.map((m) => {
          const name = m.name || obj.name;
          return tintOneMaterial(m, name, paintNames.has(name), paintColor, tint);
        });
      } else if (obj.material) {
        const name = obj.material.name || obj.name;
        obj.material = tintOneMaterial(obj.material, name, paintNames.has(name), paintColor, tint);
      }
    });
  }, [clone, paintNames, paintColor, tint]);

  return clone;
}
