import * as THREE from "three";
import type { FrameColorId, FrameId } from "@/lib/glasses";

export type GlassesMaterialSet = {
  primary: THREE.MeshPhysicalMaterial;
  metal: THREE.MeshPhysicalMaterial;
  templeTip: THREE.MeshPhysicalMaterial;
  nosePad: THREE.MeshPhysicalMaterial;
  lens: THREE.MeshPhysicalMaterial;
  dispose: () => void;
};

const METAL_STYLES = new Set<FrameId>(["aviator", "round", "geometric"]);

function createTortoiseTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Warm amber optical base
  ctx.fillStyle = "#5c2e14";
  ctx.fillRect(0, 0, 256, 256);

  // Deterministic organic tortoiseshell mottling
  let seed = 4219;
  const next = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const palette = ["#241008", "#3a190c", "#8c4a1e", "#b86b28", "#d48d3b", "#1a0b05"];
  for (let i = 0; i < 150; i++) {
    const x = next() * 256;
    const y = next() * 256;
    const rx = 8 + next() * 28;
    const ry = 5 + next() * 18;
    const angle = next() * Math.PI;
    const color = palette[Math.floor(next() * palette.length)] ?? "#3a190c";
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const grad = ctx.createRadialGradient(0, 0, 1, 0, 0, rx);
    grad.addColorStop(0, color);
    grad.addColorStop(1, "rgba(42, 18, 8, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  // ExtrudeGeometry UVs are in raw meter units (~0.05m per rim), so repeat finely for realistic mottling.
  texture.repeat.set(22, 22);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function createGlassesMaterials(id: FrameId, color: FrameColorId): GlassesMaterialSet {
  const isMetalStyle = METAL_STYLES.has(id);
  const tortoiseTexture =
    color === "tortoise" || (color === "gold" && isMetalStyle) ? createTortoiseTexture() : null;

  let primary: THREE.MeshPhysicalMaterial;
  let metal: THREE.MeshPhysicalMaterial;
  let templeTip: THREE.MeshPhysicalMaterial;

  if (color === "gold") {
    primary = new THREE.MeshPhysicalMaterial({
      color: "#c8a35a",
      metalness: 0.9,
      roughness: 0.18,
      clearcoat: 0.45,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.5,
    });
    metal = new THREE.MeshPhysicalMaterial({
      color: "#d4b36a",
      metalness: 0.94,
      roughness: 0.15,
      clearcoat: 0.35,
      envMapIntensity: 1.6,
    });
    templeTip = new THREE.MeshPhysicalMaterial({
      color: tortoiseTexture ? "#ffffff" : "#4e2a16",
      map: tortoiseTexture,
      metalness: 0.04,
      roughness: 0.18,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.1,
    });
  } else if (color === "tortoise") {
    primary = new THREE.MeshPhysicalMaterial({
      color: tortoiseTexture ? "#ffffff" : "#6b381b",
      map: tortoiseTexture,
      metalness: isMetalStyle ? 0.35 : 0.05,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.25,
    });
    metal = new THREE.MeshPhysicalMaterial({
      color: "#c9a45c",
      metalness: 0.9,
      roughness: 0.2,
      envMapIntensity: 1.5,
    });
    templeTip = primary.clone();
  } else {
    // Classic Ink / Espresso Black optical acetate or satin gunmetal
    primary = new THREE.MeshPhysicalMaterial({
      color: isMetalStyle ? "#20242c" : "#111318",
      metalness: isMetalStyle ? 0.82 : 0.04,
      roughness: isMetalStyle ? 0.24 : 0.22,
      clearcoat: isMetalStyle ? 0.3 : 0.55,
      clearcoatRoughness: 0.16,
      envMapIntensity: isMetalStyle ? 1.2 : 0.72,
    });
    metal = new THREE.MeshPhysicalMaterial({
      color: "#c5cbd4",
      metalness: 0.92,
      roughness: 0.18,
      envMapIntensity: 1.5,
    });
    templeTip = new THREE.MeshPhysicalMaterial({
      color: "#181a20",
      metalness: 0.05,
      roughness: 0.18,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
    });
  }

  const nosePad = new THREE.MeshPhysicalMaterial({
    color: "#e6ecf2",
    metalness: 0,
    roughness: 0.25,
    transparent: true,
    opacity: 0.58,
    clearcoat: 0.4,
    depthWrite: false,
  });

  const lens = new THREE.MeshPhysicalMaterial({
    color: "#eef5ff",
    metalness: 0.02,
    roughness: 0.02,
    transparent: true,
    opacity: 0.055,
    ior: 1.52,
    reflectivity: 0.92,
    clearcoat: 1.0,
    clearcoatRoughness: 0.015,
    iridescence: 0.38,
    iridescenceIOR: 1.38,
    iridescenceThicknessRange: [220, 380],
    envMapIntensity: 1.45,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  return {
    primary,
    metal,
    templeTip,
    nosePad,
    lens,
    dispose: () => {
      tortoiseTexture?.dispose();
      primary.dispose();
      metal.dispose();
      templeTip.dispose();
      nosePad.dispose();
      lens.dispose();
    },
  };
}
