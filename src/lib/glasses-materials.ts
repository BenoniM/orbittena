import * as THREE from "three";
import {
  DEFAULT_LENS_SELECTION,
  getLensSwatch,
  type FrameColorId,
  type FrameId,
  type LensSelection,
} from "@/lib/glasses";

export type GlassesMaterialSet = {
  primary: THREE.MeshPhysicalMaterial;
  metal: THREE.MeshPhysicalMaterial;
  templeTip: THREE.MeshPhysicalMaterial;
  nosePad: THREE.MeshPhysicalMaterial;
  lens: THREE.MeshPhysicalMaterial;
  updateLens: (selection: LensSelection) => void;
  dispose: () => void;
};

const METAL_STYLES = new Set<FrameId>(["aviator", "round", "geometric"]);

function createGradientLensTextures(
  topColor: string,
  topOpacity: number,
  bottomColor: string,
  bottomOpacity: number,
) {
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = 16;
  colorCanvas.height = 128;
  const colorCtx = colorCanvas.getContext("2d");
  let colorMap: THREE.CanvasTexture | null = null;
  if (colorCtx) {
    const grad = colorCtx.createLinearGradient(0, 0, 0, colorCanvas.height);
    grad.addColorStop(0, topColor);
    grad.addColorStop(0.45, topColor);
    grad.addColorStop(1, bottomColor);
    colorCtx.fillStyle = grad;
    colorCtx.fillRect(0, 0, colorCanvas.width, colorCanvas.height);
    colorMap = new THREE.CanvasTexture(colorCanvas);
    colorMap.colorSpace = THREE.SRGBColorSpace;
    colorMap.wrapS = THREE.ClampToEdgeWrapping;
    colorMap.wrapT = THREE.ClampToEdgeWrapping;
    colorMap.needsUpdate = true;
  }

  const alphaCanvas = document.createElement("canvas");
  alphaCanvas.width = 16;
  alphaCanvas.height = 128;
  const alphaCtx = alphaCanvas.getContext("2d");
  let alphaMap: THREE.CanvasTexture | null = null;
  if (alphaCtx) {
    const toByte = (alpha: number) => Math.round(Math.min(1, Math.max(0, alpha)) * 255);
    const top = toByte(topOpacity);
    const mid = toByte(topOpacity * 0.68);
    const low = toByte(Math.max(bottomOpacity * 1.45, 0.24));
    const bot = toByte(bottomOpacity);
    const grad = alphaCtx.createLinearGradient(0, 0, 0, alphaCanvas.height);
    grad.addColorStop(0, `rgb(${top}, ${top}, ${top})`);
    grad.addColorStop(0.42, `rgb(${mid}, ${mid}, ${mid})`);
    grad.addColorStop(0.76, `rgb(${low}, ${low}, ${low})`);
    grad.addColorStop(1, `rgb(${bot}, ${bot}, ${bot})`);
    alphaCtx.fillStyle = grad;
    alphaCtx.fillRect(0, 0, alphaCanvas.width, alphaCanvas.height);
    alphaMap = new THREE.CanvasTexture(alphaCanvas);
    alphaMap.wrapS = THREE.ClampToEdgeWrapping;
    alphaMap.wrapT = THREE.ClampToEdgeWrapping;
    alphaMap.needsUpdate = true;
  }

  return { colorMap, alphaMap };
}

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

export function createGlassesMaterials(
  id: FrameId,
  color: FrameColorId,
  initialLens: LensSelection = DEFAULT_LENS_SELECTION,
): GlassesMaterialSet {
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

  let lensColorMap: THREE.CanvasTexture | null = null;
  let lensAlphaMap: THREE.CanvasTexture | null = null;
  const updateLens = (selection: LensSelection) => {
    const swatch = getLensSwatch(selection);
    lensColorMap?.dispose();
    lensAlphaMap?.dispose();
    lensColorMap = null;
    lensAlphaMap = null;

    if (selection.category === "gradient") {
      const created = createGradientLensTextures(
        swatch.color,
        swatch.opacity,
        swatch.bottomColor ?? "#dfe4ec",
        swatch.bottomOpacity ?? 0.14,
      );
      lensColorMap = created.colorMap;
      lensAlphaMap = created.alphaMap;
      lens.color.set("#ffffff");
      lens.map = lensColorMap;
      lens.alphaMap = lensAlphaMap;
      lens.emissive.set("#ffffff");
      lens.emissiveMap = lensColorMap;
      lens.emissiveIntensity = 0.28;
      lens.opacity = 1;
      lens.roughness = 0.08;
      lens.metalness = 0.02;
      lens.clearcoat = 0.55;
      lens.clearcoatRoughness = 0.05;
      lens.iridescence = 0.06;
      lens.envMapIntensity = 0.45;
    } else if (selection.category === "solid") {
      lens.color.set(swatch.color);
      lens.map = null;
      lens.alphaMap = null;
      lens.emissive.set(swatch.color);
      lens.emissiveMap = null;
      lens.emissiveIntensity = 0.24;
      lens.opacity = swatch.opacity;
      lens.roughness = 0.08;
      lens.metalness = 0.02;
      lens.clearcoat = 0.55;
      lens.clearcoatRoughness = 0.05;
      lens.iridescence = 0.06;
      lens.envMapIntensity = 0.45;
    } else {
      lens.color.set(swatch.color);
      lens.map = null;
      lens.alphaMap = null;
      lens.emissive.set("#000000");
      lens.emissiveMap = null;
      lens.emissiveIntensity = 0;
      lens.opacity = swatch.opacity;
      lens.roughness = 0.02;
      lens.metalness = 0.02;
      lens.clearcoat = 1.0;
      lens.clearcoatRoughness = 0.015;
      lens.iridescence = 0.38;
      lens.envMapIntensity = 1.45;
    }
    lens.needsUpdate = true;
  };

  updateLens(initialLens);

  return {
    primary,
    metal,
    templeTip,
    nosePad,
    lens,
    updateLens,
    dispose: () => {
      tortoiseTexture?.dispose();
      lensColorMap?.dispose();
      lensAlphaMap?.dispose();
      primary.dispose();
      metal.dispose();
      templeTip.dispose();
      nosePad.dispose();
      lens.dispose();
    },
  };
}
