import { describe, expect, it } from "vitest";
import {
  DEFAULT_SCENE_LIGHTING,
  estimateLightingFromPixels,
  smoothSceneLighting,
} from "@/lib/glasses-lighting";

function makeSolidImage(width: number, height: number, r: number, g: number, b: number) {
  const data = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    data[i * 4] = r;
    data[i * 4 + 1] = g;
    data[i * 4 + 2] = b;
    data[i * 4 + 3] = 255;
  }
  return data;
}

describe("real-world glasses lighting estimation", () => {
  it("lowers exposure and light energy in dim rooms and raises them in bright daylight", () => {
    const dim = estimateLightingFromPixels(makeSolidImage(16, 12, 32, 30, 28), 16, 12);
    const bright = estimateLightingFromPixels(makeSolidImage(16, 12, 210, 208, 205), 16, 12);

    expect(dim.exposure).toBeLessThan(bright.exposure);
    expect(dim.keyIntensity).toBeLessThan(bright.keyIntensity);
    expect(dim.ambientIntensity).toBeLessThan(bright.ambientIntensity);
    expect(dim.envIntensity).toBeLessThan(bright.envIntensity);
  });

  it("tracks horizontal and vertical key light direction across the mirrored face", () => {
    const w = 16;
    const h = 12;
    const rightLit = new Uint8ClampedArray(w * h * 4);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        // Unmirrored x < w/2 maps to mirrored right side (nx > 0.5)
        const isBrightSide = x < w / 2;
        const isTop = y < h / 2;
        const val = (isBrightSide ? 185 : 55) + (isTop ? 35 : 0);
        const idx = (y * w + x) * 4;
        rightLit[idx] = val;
        rightLit[idx + 1] = val;
        rightLit[idx + 2] = val;
        rightLit[idx + 3] = 255;
      }
    }
    const lighting = estimateLightingFromPixels(
      rightLit,
      w,
      h,
      { minX: 0.2, maxX: 0.8, minY: 0.1, maxY: 0.9 },
      true,
    );
    expect(lighting.keyPosition[0]).toBeGreaterThan(80);
    expect(lighting.fillPosition[0]).toBeLessThan(0);
    expect(lighting.keyPosition[1]).toBeGreaterThan(210);
  });

  it("adapts color temperature to warm indoor vs cool daylight scenes", () => {
    const warm = estimateLightingFromPixels(makeSolidImage(16, 12, 220, 165, 110), 16, 12);
    const cool = estimateLightingFromPixels(makeSolidImage(16, 12, 150, 185, 230), 16, 12);

    const warmR = parseInt(warm.keyColor.slice(1, 3), 16);
    const warmB = parseInt(warm.keyColor.slice(5, 7), 16);
    const coolR = parseInt(cool.keyColor.slice(1, 3), 16);
    const coolB = parseInt(cool.keyColor.slice(5, 7), 16);

    expect(warmR).toBeGreaterThan(warmB);
    expect(coolB).toBeGreaterThan(coolR);
  });

  it("smoothly interpolates lighting changes without overshooting", () => {
    const target = estimateLightingFromPixels(makeSolidImage(16, 12, 230, 210, 180), 16, 12);
    const smoothed = smoothSceneLighting(DEFAULT_SCENE_LIGHTING, target, 80);

    expect(smoothed.exposure).toBeGreaterThan(DEFAULT_SCENE_LIGHTING.exposure);
    expect(smoothed.exposure).toBeLessThan(target.exposure);
  });
});
