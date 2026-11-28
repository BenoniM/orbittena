import type { FaceBox } from "@/lib/glasses-attachment";

export type SceneLighting = {
  ambientIntensity: number;
  keyIntensity: number;
  fillIntensity: number;
  rimIntensity: number;
  keyPosition: [number, number, number];
  fillPosition: [number, number, number];
  rimPosition: [number, number, number];
  keyColor: string;
  fillColor: string;
  ambientColor: string;
  exposure: number;
  envIntensity: number;
  luma: number;
  contrast: number;
};

export const DEFAULT_SCENE_LIGHTING: SceneLighting = {
  ambientIntensity: 0.55,
  keyIntensity: 1.85,
  fillIntensity: 0.68,
  rimIntensity: 0.45,
  keyPosition: [260, 420, 680],
  fillPosition: [-280, 140, 420],
  rimPosition: [-140, 340, -480],
  keyColor: "#fffaf2",
  fillColor: "#e6eefc",
  ambientColor: "#f5f4f2",
  exposure: 0.96,
  envIntensity: 1.0,
  luma: 0.46,
  contrast: 0.35,
};

function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(maximum, Math.max(minimum, value));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function toHex(r: number, g: number, b: number) {
  const byte = (v: number) =>
    Math.round(clamp(v, 0, 255))
      .toString(16)
      .padStart(2, "0");
  return `#${byte(r)}${byte(g)}${byte(b)}`;
}

function parseHex(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  return [
    parseInt(clean.slice(0, 2), 16) || 255,
    parseInt(clean.slice(2, 4), 16) || 255,
    parseInt(clean.slice(4, 6), 16) || 255,
  ];
}

function lerpHex(a: string, b: string, t: number) {
  const [ar, ag, ab] = parseHex(a);
  const [br, bg, bb] = parseHex(b);
  return toHex(lerp(ar, br, t), lerp(ag, bg, t), lerp(ab, bb, t));
}

/** Normalizes an RGB sample into a gentle real-world light tint without oversaturating frames. */
function tintColor(r: number, g: number, b: number, saturationWeight = 0.45) {
  const maxChannel = Math.max(1, r, g, b);
  const nr = (r / maxChannel) * 255;
  const ng = (g / maxChannel) * 255;
  const nb = (b / maxChannel) * 255;
  return toHex(
    lerp(255, nr, saturationWeight),
    lerp(255, ng, saturationWeight),
    lerp(255, nb, saturationWeight),
  );
}

/**
 * Estimates real-world light intensity, direction, contrast, and color temperature from a low-res
 * video frame buffer and optional mirrored face bounds. Runs completely on-device.
 */
export function estimateLightingFromPixels(
  rgba: ArrayLike<number>,
  width: number,
  height: number,
  faceBox?: FaceBox,
  mirrored = true,
): SceneLighting {
  if (width <= 0 || height <= 0 || rgba.length < width * height * 4) {
    return { ...DEFAULT_SCENE_LIGHTING };
  }

  const box = faceBox ?? { minX: 0.28, maxX: 0.72, minY: 0.18, maxY: 0.82 };
  const midX = (box.minX + box.maxX) * 0.5;
  const midY = (box.minY + box.maxY) * 0.5;

  let sceneLumaSum = 0;
  let sceneR = 0;
  let sceneG = 0;
  let sceneB = 0;
  let sceneCount = 0;

  let faceLumaSum = 0;
  let faceCount = 0;
  let faceLeftSum = 0;
  let faceLeftCount = 0;
  let faceRightSum = 0;
  let faceRightCount = 0;
  let faceTopSum = 0;
  let faceTopCount = 0;
  let faceBottomSum = 0;
  let faceBottomCount = 0;

  let frameLeftSum = 0;
  let frameLeftCount = 0;
  let frameRightSum = 0;
  let frameRightCount = 0;
  let frameTopSum = 0;
  let frameTopCount = 0;
  let frameBottomSum = 0;
  let frameBottomCount = 0;

  let bgLumaSum = 0;
  let bgCount = 0;

  const lumas: number[] = [];
  let highlightR = 0;
  let highlightG = 0;
  let highlightB = 0;
  let highlightWeight = 0;

  for (let py = 0; py < height; py++) {
    const ny = (py + 0.5) / height;
    for (let px = 0; px < width; px++) {
      const idx = (py * width + px) * 4;
      const r = rgba[idx] ?? 0;
      const g = rgba[idx + 1] ?? 0;
      const b = rgba[idx + 2] ?? 0;
      const luma = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

      // Mirror X so directional gradients align with the mirrored preview stage.
      const nx = mirrored ? 1 - (px + 0.5) / width : (px + 0.5) / width;

      sceneLumaSum += luma;
      sceneR += r;
      sceneG += g;
      sceneB += b;
      sceneCount += 1;
      lumas.push(luma);

      if (luma > 0.55) {
        const w = luma * luma;
        highlightR += r * w;
        highlightG += g * w;
        highlightB += b * w;
        highlightWeight += w;
      }

      if (nx < 0.45) {
        frameLeftSum += luma;
        frameLeftCount += 1;
      } else if (nx > 0.55) {
        frameRightSum += luma;
        frameRightCount += 1;
      }
      if (ny < 0.45) {
        frameTopSum += luma;
        frameTopCount += 1;
      } else if (ny > 0.55) {
        frameBottomSum += luma;
        frameBottomCount += 1;
      }

      const inFace = nx >= box.minX && nx <= box.maxX && ny >= box.minY && ny <= box.maxY;
      if (inFace) {
        faceLumaSum += luma;
        faceCount += 1;
        if (nx < midX) {
          faceLeftSum += luma;
          faceLeftCount += 1;
        } else {
          faceRightSum += luma;
          faceRightCount += 1;
        }
        if (ny < midY) {
          faceTopSum += luma;
          faceTopCount += 1;
        } else {
          faceBottomSum += luma;
          faceBottomCount += 1;
        }
      } else {
        bgLumaSum += luma;
        bgCount += 1;
      }
    }
  }

  lumas.sort((a, b) => a - b);
  const p20 = lumas[Math.floor(lumas.length * 0.2)] ?? 0.2;
  const p90 = lumas[Math.floor(lumas.length * 0.9)] ?? 0.65;
  const contrast = clamp(p90 - p20, 0.08, 0.85);

  const sceneLuma = sceneLumaSum / Math.max(1, sceneCount);
  const faceLuma = faceCount >= 8 ? faceLumaSum / faceCount : sceneLuma;
  const bgLuma = bgCount >= 8 ? bgLumaSum / bgCount : sceneLuma;
  const effectiveLuma = clamp(faceLuma * 0.72 + sceneLuma * 0.28, 0.08, 0.95);

  const faceGradX =
    faceRightCount > 0 && faceLeftCount > 0
      ? faceRightSum / faceRightCount - faceLeftSum / faceLeftCount
      : 0;
  const frameGradX =
    frameRightCount > 0 && frameLeftCount > 0
      ? frameRightSum / frameRightCount - frameLeftSum / frameLeftCount
      : 0;
  const gradX = clamp(faceGradX * 0.72 + frameGradX * 0.28, -0.45, 0.45);

  const faceGradY =
    faceTopCount > 0 && faceBottomCount > 0
      ? faceTopSum / faceTopCount - faceBottomSum / faceBottomCount
      : 0;
  const frameGradY =
    frameTopCount > 0 && frameBottomCount > 0
      ? frameTopSum / frameTopCount - frameBottomSum / frameBottomCount
      : 0;
  const gradY = clamp(faceGradY * 0.68 + frameGradY * 0.32, -0.4, 0.45);

  const avgR = sceneR / Math.max(1, sceneCount);
  const avgG = sceneG / Math.max(1, sceneCount);
  const avgB = sceneB / Math.max(1, sceneCount);
  const keyR = highlightWeight > 0 ? highlightR / highlightWeight : avgR;
  const keyG = highlightWeight > 0 ? highlightG / highlightWeight : avgG;
  const keyB = highlightWeight > 0 ? highlightB / highlightWeight : avgB;

  const keyColor = tintColor(keyR, keyG, keyB, 0.48);
  const ambientColor = tintColor(avgR, avgG, avgB, 0.38);
  const fillColor = lerpHex(ambientColor, "#e6f0ff", 0.25);

  // Scale light energies smoothly to match dim rooms, indoor daylight, and bright outdoors.
  const brightnessNorm = clamp((effectiveLuma - 0.1) / 0.72, 0, 1);
  const contrastFactor = clamp((contrast - 0.12) / 0.55, 0, 1);
  const exposure = lerp(0.72, 1.08, brightnessNorm);
  const keyIntensity = lerp(0.95, 2.25, brightnessNorm) * (0.88 + contrastFactor * 0.28);
  const ambientIntensity = lerp(0.26, 0.52, brightnessNorm) * (1.06 - contrastFactor * 0.22);
  const fillIntensity = lerp(0.24, 0.74, brightnessNorm) * (1.05 - contrastFactor * 0.25);
  const backlightRatio = clamp(bgLuma - faceLuma, 0, 0.5);
  const rimIntensity = lerp(0.24, 0.68, brightnessNorm) + backlightRatio * 1.25;
  const envIntensity = lerp(0.45, 1.12, brightnessNorm);

  const keyX = clamp(gradX * 1450, -560, 560);
  const keyY = clamp(210 + gradY * 1150, -260, 620);

  return {
    ambientIntensity,
    keyIntensity,
    fillIntensity,
    rimIntensity,
    keyPosition: [keyX, keyY, 640],
    fillPosition: [-keyX * 0.8, 110 - gradY * 240, 440],
    rimPosition: [-keyX * 0.35, 360, -480],
    keyColor,
    fillColor,
    ambientColor,
    exposure,
    envIntensity,
    luma: effectiveLuma,
    contrast,
  };
}

export function smoothSceneLighting(
  current: SceneLighting | null,
  target: SceneLighting,
  elapsedMs: number,
): SceneLighting {
  if (!current || elapsedMs >= 600) return { ...target };
  if (elapsedMs <= 0) return { ...current };
  const t = 1 - Math.exp(-elapsedMs / 240);
  return {
    ambientIntensity: lerp(current.ambientIntensity, target.ambientIntensity, t),
    keyIntensity: lerp(current.keyIntensity, target.keyIntensity, t),
    fillIntensity: lerp(current.fillIntensity, target.fillIntensity, t),
    rimIntensity: lerp(current.rimIntensity, target.rimIntensity, t),
    keyPosition: [
      lerp(current.keyPosition[0], target.keyPosition[0], t),
      lerp(current.keyPosition[1], target.keyPosition[1], t),
      lerp(current.keyPosition[2], target.keyPosition[2], t),
    ],
    fillPosition: [
      lerp(current.fillPosition[0], target.fillPosition[0], t),
      lerp(current.fillPosition[1], target.fillPosition[1], t),
      lerp(current.fillPosition[2], target.fillPosition[2], t),
    ],
    rimPosition: [
      lerp(current.rimPosition[0], target.rimPosition[0], t),
      lerp(current.rimPosition[1], target.rimPosition[1], t),
      lerp(current.rimPosition[2], target.rimPosition[2], t),
    ],
    keyColor: lerpHex(current.keyColor, target.keyColor, t),
    fillColor: lerpHex(current.fillColor, target.fillColor, t),
    ambientColor: lerpHex(current.ambientColor, target.ambientColor, t),
    exposure: lerp(current.exposure, target.exposure, t),
    envIntensity: lerp(current.envIntensity, target.envIntensity, t),
    luma: lerp(current.luma, target.luma, t),
    contrast: lerp(current.contrast, target.contrast, t),
  };
}

/**
 * Samples the live camera feed into a tiny offscreen canvas, estimates scene lighting, and
 * paints a soft equirectangular reflection environment matching the user's surroundings.
 */
export function sampleVideoLighting(
  video: HTMLVideoElement,
  samplerCanvas: HTMLCanvasElement,
  envCanvas: HTMLCanvasElement,
  faceBox?: FaceBox,
  mirrored = true,
): SceneLighting | null {
  if (video.readyState < 2 || video.videoWidth <= 0 || video.videoHeight <= 0) return null;
  const sampleW = samplerCanvas.width;
  const sampleH = samplerCanvas.height;
  const sampleCtx = samplerCanvas.getContext("2d", { willReadFrequently: true });
  if (!sampleCtx) return null;

  sampleCtx.drawImage(video, 0, 0, sampleW, sampleH);
  const { data } = sampleCtx.getImageData(0, 0, sampleW, sampleH);
  const lighting = estimateLightingFromPixels(data, sampleW, sampleH, faceBox, mirrored);

  const envCtx = envCanvas.getContext("2d");
  if (envCtx) {
    const ew = envCanvas.width;
    const eh = envCanvas.height;
    // Darker room base so dark frames keep deep contrast while specular lobes pop realistically
    envCtx.fillStyle = "#161920";
    envCtx.globalAlpha = 1;
    envCtx.fillRect(0, 0, ew, eh);

    envCtx.save();
    envCtx.globalAlpha = clamp(0.18 + lighting.luma * 0.24, 0.18, 0.42);
    envCtx.fillStyle = lighting.ambientColor;
    envCtx.fillRect(0, 0, ew, eh * 0.65);
    envCtx.restore();

    // Project the blurred mirrored room feed onto the front hemisphere (equirectangular u in [0.25, 0.75])
    envCtx.save();
    envCtx.globalAlpha = clamp(0.25 + lighting.luma * 0.35, 0.22, 0.58);
    envCtx.filter = "blur(3px)";
    if (mirrored) {
      envCtx.translate(ew * 0.75, 0);
      envCtx.scale(-1, 1);
      envCtx.drawImage(samplerCanvas, 0, eh * 0.08, ew * 0.5, eh * 0.84);
    } else {
      envCtx.drawImage(samplerCanvas, ew * 0.25, eh * 0.08, ew * 0.5, eh * 0.84);
    }
    envCtx.restore();

    // Directional key light specular lobe on the environment map
    const keyU = clamp(0.5 + (lighting.keyPosition[0] / 600) * 0.22, 0.15, 0.85) * ew;
    const keyV = clamp(0.45 - (lighting.keyPosition[1] / 650) * 0.28, 0.1, 0.8) * eh;
    const keyRadius = ew * 0.24;
    const keyGrad = envCtx.createRadialGradient(keyU, keyV, 1, keyU, keyV, keyRadius);
    keyGrad.addColorStop(0, lighting.keyColor);
    keyGrad.addColorStop(0.45, lighting.keyColor);
    keyGrad.addColorStop(1, "rgba(255,255,255,0)");
    envCtx.save();
    envCtx.globalCompositeOperation = "screen";
    envCtx.globalAlpha = clamp(0.35 + lighting.luma * 0.55, 0.35, 0.9);
    envCtx.fillStyle = keyGrad;
    envCtx.fillRect(0, 0, ew, eh);

    // Softer fill lobe on the opposite side
    const fillU = clamp(0.5 + (lighting.fillPosition[0] / 600) * 0.22, 0.12, 0.88) * ew;
    const fillV = clamp(0.5 - (lighting.fillPosition[1] / 650) * 0.22, 0.15, 0.85) * eh;
    const fillGrad = envCtx.createRadialGradient(fillU, fillV, 1, fillU, fillV, ew * 0.28);
    fillGrad.addColorStop(0, lighting.fillColor);
    fillGrad.addColorStop(1, "rgba(255,255,255,0)");
    envCtx.globalAlpha = 0.35;
    envCtx.fillStyle = fillGrad;
    envCtx.fillRect(0, 0, ew, eh);
    envCtx.restore();
  }

  return lighting;
}
