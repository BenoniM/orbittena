import { describe, expect, it } from "vitest";
import {
  DEFAULT_LENS_SELECTION,
  FRAME_IDS,
  GRADIENT_LENS_SWATCHES,
  SOLID_LENS_SWATCHES,
  calculateGlassesFit,
  getGlassesProjection,
  getLensSwatch,
  readFacialPose,
  smoothGlassesFit,
} from "@/lib/glasses";
import { createGlassesMaterials } from "@/lib/glasses-materials";

describe("glasses collection", () => {
  it("offers eight distinct photorealistic frame styles", () => {
    expect(FRAME_IDS).toEqual([
      "rectangle",
      "round",
      "cat-eye",
      "aviator",
      "square",
      "browline",
      "oval",
      "geometric",
    ]);
    expect(new Set(FRAME_IDS).size).toBe(8);
  });
});

describe("glasses camera alignment", () => {
  it("mirrors eye landmarks and fits the realistic frame to eye distance", () => {
    const fit = calculateGlassesFit(
      { x: 0.4, y: 0.4 },
      { x: 0.6, y: 0.4 },
      { width: 1000, height: 500 },
      { width: 500, height: 500 },
    );

    expect(fit).toEqual({ x: 250, y: 208, width: 470, angle: 0, yaw: 0, pitch: 0 });
  });

  it("keeps the midpoint centered without mirroring", () => {
    const fit = calculateGlassesFit(
      { x: 0.4, y: 0.4 },
      { x: 0.6, y: 0.4 },
      { width: 1000, height: 500 },
      { width: 500, height: 500 },
      1,
      false,
    );

    expect(fit?.x).toBe(250);
    expect(fit?.width).toBe(470);
  });

  it("applies the visitor's size adjustment", () => {
    const fit = calculateGlassesFit(
      { x: 0.4, y: 0.5 },
      { x: 0.6, y: 0.5 },
      { width: 500, height: 500 },
      { width: 500, height: 500 },
      1.2,
    );

    expect(fit?.width).toBeCloseTo(282);
  });

  it("rejects missing video dimensions instead of displaying a misplaced frame", () => {
    expect(calculateGlassesFit(
      { x: 0.4, y: 0.4 },
      { x: 0.6, y: 0.4 },
      { width: 0, height: 0 },
      { width: 500, height: 500 },
    )).toBeNull();
  });
});

describe("head-angle projection", () => {
  it("reads yaw and pitch from a facial transformation matrix", () => {
    const matrix = new Array<number>(16).fill(0);
    matrix[0] = Math.cos(Math.PI / 6);
    matrix[8] = Math.sin(Math.PI / 6);
    matrix[9] = -Math.sin(Math.PI / 18);
    matrix[15] = 1;

    const pose = readFacialPose(matrix, false);
    expect(pose.yaw).toBeCloseTo(30);
    expect(pose.pitch).toBeCloseTo(10);
    expect(readFacialPose(matrix, true).yaw).toBeCloseTo(-30);
  });

  it("uses a neutral pose when matrix data is unavailable", () => {
    expect(readFacialPose(undefined)).toEqual({ yaw: 0, pitch: 0 });
    expect(readFacialPose([1, 0, 0])).toEqual({ yaw: 0, pitch: 0 });
  });

  it("adds restrained perspective without changing the eye-aligned position", () => {
    const fit = calculateGlassesFit(
      { x: 0.4, y: 0.4 },
      { x: 0.6, y: 0.4 },
      { width: 500, height: 500 },
      { width: 500, height: 500 },
      1,
      true,
      { yaw: 15, pitch: 10 },
    );

    expect(fit).toMatchObject({ x: 250, y: 204, yaw: 15, pitch: 10 });
    const projection = fit ? getGlassesProjection(fit) : null;
    expect(projection?.skew).toBeCloseTo(Math.sin(Math.PI / 12) * 7);
    expect(projection?.verticalScale).toBeCloseTo(0.975);
  });

  it("reveals the correct temple and directional shade across the 180° range", () => {
    const base = calculateGlassesFit(
      { x: 0.4, y: 0.4 },
      { x: 0.6, y: 0.4 },
      { width: 500, height: 500 },
      { width: 500, height: 500 },
    );
    if (!base) throw new Error("Expected a valid base fit");
    const front = getGlassesProjection(base);
    const rightTurn = getGlassesProjection({ ...base, yaw: 80 });
    const leftTurn = getGlassesProjection({ ...base, yaw: -80 });

    expect(rightTurn.templeLength).toBeGreaterThan(front.templeLength * 10);
    expect(rightTurn.leftTemple).toBeGreaterThan(rightTurn.rightTemple);
    expect(rightTurn.shadeRight).toBeGreaterThan(rightTurn.shadeLeft);
    expect(leftTurn.rightTemple).toBeGreaterThan(leftTurn.leftTemple);
    expect(leftTurn.shadeLeft).toBeGreaterThan(leftTurn.shadeRight);
    expect(rightTurn.glareShift).toBeLessThan(0);
    expect(leftTurn.glareShift).toBeGreaterThan(0);
  });
});

describe("smooth glasses tracking", () => {
  const current = { x: 100, y: 120, width: 240, angle: 10, yaw: -4, pitch: 2 };
  const target = { x: 140, y: 100, width: 280, angle: 14, yaw: 8, pitch: 6 };

  it("moves toward a new detection without jumping past it", () => {
    const smoothed = smoothGlassesFit(current, target, 16);

    expect(smoothed.x).toBeGreaterThan(current.x);
    expect(smoothed.x).toBeLessThan(target.x);
    expect(smoothed.y).toBeLessThan(current.y);
    expect(smoothed.y).toBeGreaterThan(target.y);
    expect(smoothed.width).toBeGreaterThan(current.width);
    expect(smoothed.width).toBeLessThan(target.width);
    expect(smoothed.yaw).toBeGreaterThan(current.yaw);
    expect(smoothed.yaw).toBeLessThan(target.yaw);
  });

  it("snaps the first visible detection directly into place", () => {
    expect(smoothGlassesFit(null, target, 16)).toEqual(target);
  });

  it("uses the shortest rotation path across the angle boundary", () => {
    const smoothed = smoothGlassesFit(
      { ...current, angle: 179 },
      { ...target, angle: -179 },
      16,
    );

    expect(Math.abs(smoothed.angle)).toBeGreaterThan(179);
    expect(Math.abs(smoothed.angle)).toBeLessThanOrEqual(180);
  });
});

describe("lens customization options", () => {
  it("provides the clear, solid, and gradient swatch collections", () => {
    expect(SOLID_LENS_SWATCHES).toHaveLength(5);
    expect(GRADIENT_LENS_SWATCHES).toHaveLength(6);
    expect(getLensSwatch(DEFAULT_LENS_SELECTION).id).toBe("everyday");
    expect(getLensSwatch({ category: "solid", id: "navy" }).id).toBe("navy");
    expect(getLensSwatch({ category: "gradient", id: "missing" }).id).toBe("slate");
  });

  it("updates 3D lens material state across clear, solid, and gradient selections", () => {
    const materials = createGlassesMaterials("rectangle", "ink");
    expect(materials.lens.opacity).toBeCloseTo(0.055);
    expect(materials.lens.emissiveIntensity).toBe(0);

    materials.updateLens({ category: "solid", id: "navy" });
    expect(materials.lens.color.getHexString()).toBe("17376e");
    expect(materials.lens.emissive.getHexString()).toBe("17376e");
    expect(materials.lens.opacity).toBeCloseTo(0.82);
    expect(materials.lens.emissiveIntensity).toBeGreaterThan(0);

    materials.updateLens({ category: "gradient", id: "sky" });
    expect(materials.lens.color.getHexString()).toBe("ffffff");
    expect(materials.lens.emissive.getHexString()).toBe("ffffff");
    expect(materials.lens.opacity).toBe(1);
    expect(materials.lens.emissiveIntensity).toBeGreaterThan(0);

    materials.updateLens(DEFAULT_LENS_SELECTION);
    expect(materials.lens.map).toBeNull();
    expect(materials.lens.alphaMap).toBeNull();
    expect(materials.lens.emissiveMap).toBeNull();
    expect(materials.lens.opacity).toBeCloseTo(0.055);
    expect(materials.lens.emissiveIntensity).toBe(0);

    materials.dispose();
  });
});
