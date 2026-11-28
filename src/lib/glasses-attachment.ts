import {
  calculateGlassesFit,
  type GlassesFit,
  type GlassesPoint,
  type HeadPose,
  type VideoSize,
} from "@/lib/glasses";

export type FacePoint = GlassesPoint & { z: number };
export type FaceBox = {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
};
export type GlassesAttachment = {
  fit: GlassesFit;
  face: FacePoint[];
  templeSpread: number;
  faceWidth: number;
  earWidth: number;
  earDepth: number;
  earDropY: number;
  headHeight: number;
  faceBox: FaceBox;
};

export const MODEL_FRONT_WIDTH = 0.132;
export const TRY_ON_CAMERA_FOV = 36;

function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(maximum, Math.max(minimum, value));
}

function distance3d(a: FacePoint, b: FacePoint) {
  return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
}

/** Transforms a world-space offset relative to the bridge into head-local space (inverse ZYX Euler). */
function worldToHeadLocal(
  dx: number,
  dy: number,
  dz: number,
  fit: GlassesFit,
): { x: number; y: number; z: number } {
  const rx = (fit.pitch * Math.PI) / 180;
  const ry = (fit.yaw * Math.PI) / 180;
  const rz = (-fit.angle * Math.PI) / 180;

  const cZ = Math.cos(-rz);
  const sZ = Math.sin(-rz);
  const x1 = dx * cZ - dy * sZ;
  const y1 = dx * sZ + dy * cZ;
  const z1 = dz;

  const cY = Math.cos(-ry);
  const sY = Math.sin(-ry);
  const x2 = x1 * cY + z1 * sY;
  const y2 = y1;
  const z2 = -x1 * sY + z1 * cY;

  const cX = Math.cos(-rx);
  const sX = Math.sin(-rx);
  return {
    x: x2,
    y: y2 * cX - z2 * sX,
    z: y2 * sX + z2 * cX,
  };
}

/** MediaPipe tracks the face, not the ears: 3D temple & tragion landmarks drive head size and ear placement. */
export function calculateGlassesAttachment(
  landmarks: readonly FacePoint[],
  video: VideoSize,
  viewport: VideoSize,
  size: number,
  pose: HeadPose,
): GlassesAttachment | null {
  const left = landmarks[468] ?? landmarks[133];
  const right = landmarks[473] ?? landmarks[362];
  const noseBridge = landmarks[6];
  const sellion = landmarks[168] ?? noseBridge;
  if (!left || !right || !noseBridge || !sellion) return null;
  if (landmarks.some((p) => !Number.isFinite(p.x + p.y + p.z))) return null;
  const fit = calculateGlassesFit(left, right, video, viewport, size, true, pose);
  if (!fit) return null;

  const scale = Math.max(viewport.width / video.width, viewport.height / video.height);
  const offsetX = (viewport.width - video.width * scale) / 2;
  const offsetY = (viewport.height - video.height * scale) / 2;
  const bridgeDepth = noseBridge.z * 0.55 + sellion.z * 0.45;
  const rawMap = (p: FacePoint): FacePoint => ({
    x: viewport.width - (p.x * video.width * scale + offsetX),
    y: p.y * video.height * scale + offsetY,
    z: -(p.z - bridgeDepth) * video.width * scale,
  });

  const mappedBridge = rawMap(noseBridge);
  const mappedSellion = rawMap(sellion);
  const bridge = {
    x: mappedBridge.x * 0.6 + mappedSellion.x * 0.4,
    y: mappedBridge.y * 0.55 + mappedSellion.y * 0.45,
  };
  const yawCos = Math.max(0.38, Math.cos((pose.yaw * Math.PI) / 180));
  const eyeDistance = fit.width / (2.35 * size);
  const frontalEyeDistance = eyeDistance / yawCos;

  // Measure actual 3D head widths at both upper temples (127-356) and ear tragion (234-454).
  const templeLeft = landmarks[127] ?? landmarks[234];
  const templeRight = landmarks[356] ?? landmarks[454];
  const mappedTempleL = templeLeft ? rawMap(templeLeft) : null;
  const mappedTempleR = templeRight ? rawMap(templeRight) : null;
  const yawCompensator = Math.max(0.72, yawCos);
  const frontalSideWidth =
    mappedTempleL && mappedTempleR
      ? Math.max(
          distance3d(mappedTempleL, mappedTempleR),
          Math.hypot(mappedTempleR.x - mappedTempleL.x, mappedTempleR.y - mappedTempleL.y) /
            yawCompensator,
        )
      : frontalEyeDistance * 2.12;

  const earLeft = landmarks[234] ?? templeLeft;
  const earRight = landmarks[454] ?? templeRight;
  const mappedEarL = earLeft ? rawMap(earLeft) : null;
  const mappedEarR = earRight ? rawMap(earRight) : null;
  const rawEarWidth =
    mappedEarL && mappedEarR
      ? Math.max(
          distance3d(mappedEarL, mappedEarR),
          Math.hypot(mappedEarR.x - mappedEarL.x, mappedEarR.y - mappedEarL.y) / yawCompensator,
        )
      : frontalSideWidth * 1.06;
  const earWidth = clamp(rawEarWidth, frontalSideWidth * 0.96, frontalSideWidth * 1.24);

  const forehead = landmarks[10];
  const chin = landmarks[152];
  const rawHeadHeight = forehead && chin ? distance3d(rawMap(forehead), rawMap(chin)) : 0;
  const fallbackHeadHeight = Math.max(frontalSideWidth, earWidth) * 1.42;
  const headHeight =
    rawHeadHeight >= earWidth * 0.8
      ? clamp(rawHeadHeight, earWidth * 1.05, earWidth * 1.65)
      : fallbackHeadHeight;

  // Size front frame to acknowledge both temples and wider ear/cheek sides without pinching.
  const headWidthTarget = Math.max(frontalSideWidth * 1.06, earWidth * 0.98);
  const fittedFrontalWidth =
    clamp(headWidthTarget, frontalEyeDistance * 2.02, frontalEyeDistance * 2.95) * size;
  fit.width = fittedFrontalWidth * yawCos;

  // Keep the bridge on the nose; constrain vertical tracking to the pupil line.
  fit.x = bridge.x;
  fit.y = Math.max(fit.y - eyeDistance * 0.08, Math.min(fit.y + eyeDistance * 0.08, bridge.y));

  // Estimate head-local ear height & depth from temple/tragion landmarks behind the nose bridge.
  let earDepth = fittedFrontalWidth * 0.74;
  let earDropY = -fittedFrontalWidth * 0.02;
  if (mappedTempleL && mappedTempleR && mappedEarL && mappedEarR) {
    const earMid = {
      x: (mappedTempleL.x + mappedTempleR.x) * 0.325 + (mappedEarL.x + mappedEarR.x) * 0.175,
      y: (mappedTempleL.y + mappedTempleR.y) * 0.325 + (mappedEarL.y + mappedEarR.y) * 0.175,
      z: (mappedTempleL.z + mappedTempleR.z) * 0.325 + (mappedEarL.z + mappedEarR.z) * 0.175,
    };
    const localEar = worldToHeadLocal(earMid.x - fit.x, -(earMid.y - fit.y), earMid.z, fit);
    earDepth = clamp(
      -localEar.z + earWidth * 0.14,
      fittedFrontalWidth * 0.62,
      fittedFrontalWidth * 0.9,
    );
    earDropY = clamp(localEar.y, -fittedFrontalWidth * 0.11, fittedFrontalWidth * 0.1);
  }

  // Keep the face depth occluder safely behind the protruding nose tip, bridge, and pantoscopic rims.
  const depthClearance = fit.width * 0.14;
  const maxFaceZ = -fit.width * 0.055;
  const face: FacePoint[] = [];
  let minX = 1;
  let maxX = 0;
  let minY = 1;
  let maxY = 0;
  for (let i = 0; i < 468 && i < landmarks.length; i++) {
    const raw = rawMap(landmarks[i]!);
    face.push({
      x: raw.x,
      y: raw.y,
      z: Math.min(maxFaceZ, raw.z - depthClearance),
    });
    const nx = clamp(raw.x / viewport.width, 0, 1);
    const ny = clamp(raw.y / viewport.height, 0, 1);
    if (nx < minX) minX = nx;
    if (nx > maxX) maxX = nx;
    if (ny < minY) minY = ny;
    if (ny > maxY) maxY = ny;
  }

  const templeSpread = clamp(frontalSideWidth / Math.max(1, fittedFrontalWidth), 0.88, 1.03);
  return {
    fit,
    face,
    templeSpread,
    faceWidth: frontalSideWidth,
    earWidth,
    earDepth,
    earDropY,
    headHeight,
    faceBox:
      minX < maxX && minY < maxY
        ? { minX, maxX, minY, maxY }
        : { minX: 0.3, maxX: 0.7, minY: 0.2, maxY: 0.8 },
  };
}

export function getGlassesModelScale(fit: GlassesFit) {
  return fit.width / Math.max(0.38, Math.cos((fit.yaw * Math.PI) / 180)) / MODEL_FRONT_WIDTH;
}
