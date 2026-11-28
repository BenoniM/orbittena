import { describe, expect, it } from "vitest";
import {
  calculateGlassesAttachment,
  getGlassesModelScale,
  type FacePoint,
} from "@/lib/glasses-attachment";

const video = { width: 1000, height: 1000 };
function face(): FacePoint[] {
  const points = Array.from({ length: 478 }, () => ({ x: 0.5, y: 0.4, z: 0 }));
  points[468] = { x: 0.4, y: 0.4, z: 0 };
  points[473] = { x: 0.6, y: 0.4, z: 0 };
  points[6] = { x: 0.52, y: 0.41, z: -0.05 };
  points[168] = { x: 0.52, y: 0.39, z: -0.05 };
  points[127] = { x: 0.28, y: 0.41, z: 0.03 };
  points[356] = { x: 0.72, y: 0.41, z: 0.03 };
  points[234] = { x: 0.25, y: 0.42, z: 0.03 };
  points[454] = { x: 0.75, y: 0.42, z: 0.03 };
  return points;
}
describe("complete glasses attachment", () => {
  it("anchors the bridge to the mirrored nose rather than the eye midpoint", () => {
    const result = calculateGlassesAttachment(face(), video, video, 1, { yaw: 0, pitch: 0 });
    expect(result?.fit.x).toBe(480);
    expect(result?.fit.y).toBeCloseTo(401, 1);
  });
  it("fits frame width and temple support to acknowledge the sides of the head", () => {
    const result = calculateGlassesAttachment(face(), video, video, 1, { yaw: 0, pitch: 0 });
    expect(result?.fit.width).toBeCloseTo(500 * 0.98, 1);
    expect(result?.templeSpread).toBeCloseTo(440 / 490, 2);
    expect(result?.faceWidth).toBeCloseTo(440, 1);
    expect(result?.earWidth).toBeCloseTo(500, 1);
    expect(result?.face).toHaveLength(468);
    expect(result?.face[234]?.z).toBeLessThan(result?.face[6]?.z ?? 0);
  });
  it("scales frame and ear placement to wider and narrower head sizes", () => {
    const wide = face();
    wide[127] = { x: 0.24, y: 0.41, z: 0.05 };
    wide[356] = { x: 0.76, y: 0.41, z: 0.05 };
    wide[234] = { x: 0.21, y: 0.43, z: 0.06 };
    wide[454] = { x: 0.79, y: 0.43, z: 0.06 };
    wide[10] = { x: 0.5, y: 0.15, z: -0.01 };
    wide[152] = { x: 0.5, y: 0.78, z: 0.01 };

    const wideResult = calculateGlassesAttachment(wide, video, video, 1, { yaw: 0, pitch: 0 });
    expect(wideResult?.fit.width).toBeGreaterThan(200 * 2.7);
    expect(wideResult?.earWidth).toBeCloseTo(580, 1);
    expect(wideResult?.headHeight).toBeCloseTo(630, 0);
    expect(wideResult?.earDepth).toBeGreaterThan(wideResult!.fit.width * 0.55);

    const narrow = face();
    narrow[127] = { x: 0.31, y: 0.4, z: 0.03 };
    narrow[356] = { x: 0.69, y: 0.4, z: 0.03 };
    narrow[234] = { x: 0.3, y: 0.41, z: 0.03 };
    narrow[454] = { x: 0.7, y: 0.41, z: 0.03 };

    const narrowResult = calculateGlassesAttachment(narrow, video, video, 1, { yaw: 0, pitch: 0 });
    expect(narrowResult?.fit.width).toBeCloseTo(200 * 2.02, 1);
    expect(narrowResult?.earWidth).toBeCloseTo(400, 1);
  });
  it("keeps side head width stable even when MediaPipe depth compresses on head turns", () => {
    const turned = face();
    const cos30 = Math.cos(Math.PI / 6);
    turned[468] = { x: 0.5 - 0.1 * cos30, y: 0.4, z: -0.02 };
    turned[473] = { x: 0.5 + 0.1 * cos30, y: 0.4, z: 0.02 };
    turned[127] = { x: 0.5 - 0.22 * cos30, y: 0.41, z: 0.01 };
    turned[356] = { x: 0.5 + 0.22 * cos30, y: 0.41, z: 0.05 };
    turned[234] = { x: 0.5 - 0.25 * cos30, y: 0.42, z: 0.01 };
    turned[454] = { x: 0.5 + 0.25 * cos30, y: 0.42, z: 0.05 };

    const result = calculateGlassesAttachment(turned, video, video, 1, { yaw: 30, pitch: 0 });
    expect(result?.earWidth).toBeCloseTo(500, 0);
    expect(getGlassesModelScale(result!.fit) * 0.132).toBeCloseTo(490, 0);
  });
  it("compensates eye-distance foreshortening at a 60 degree head turn", () => {
    const frontal = { x: 0, y: 0, width: 470, yaw: 0, pitch: 0, angle: 0 };
    expect(getGlassesModelScale({ ...frontal, width: 235, yaw: 60 })).toBeCloseTo(
      getGlassesModelScale(frontal),
    );
  });
  it("rejects missing nose landmarks and invalid camera sizes", () => {
    expect(calculateGlassesAttachment([], video, video, 1, { yaw: 0, pitch: 0 })).toBeNull();
    expect(
      calculateGlassesAttachment(face(), { width: 0, height: 0 }, video, 1, { yaw: 0, pitch: 0 }),
    ).toBeNull();
  });
});
