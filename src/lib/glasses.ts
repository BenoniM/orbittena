export const FRAME_IDS = [
  "rectangle",
  "round",
  "cat-eye",
  "aviator",
  "square",
  "browline",
  "oval",
  "geometric",
] as const;
export type FrameId = (typeof FRAME_IDS)[number];

export const FRAME_COLORS = [
  { id: "ink", value: "#25272d", filter: "none" },
  {
    id: "tortoise",
    value: "#744c32",
    filter: "sepia(0.8) saturate(1.8) hue-rotate(-12deg) brightness(1.1)",
  },
  {
    id: "gold",
    value: "#a7854f",
    filter: "sepia(1) saturate(2.2) hue-rotate(5deg) brightness(1.55)",
  },
] as const;
export type FrameColorId = (typeof FRAME_COLORS)[number]["id"];

export type GlassesPoint = { x: number; y: number };
export type VideoSize = { width: number; height: number };
export type HeadPose = { yaw: number; pitch: number };
export type GlassesFit = {
  x: number;
  y: number;
  width: number;
  angle: number;
  yaw: number;
  pitch: number;
};

export const FRAME_WIDTH_EYE_RATIO = 2.35;
export const FRAME_VERTICAL_EYE_OFFSET = 0.04;

const NEUTRAL_POSE = { yaw: 0, pitch: 0 };

function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(maximum, Math.max(minimum, value));
}

/** Reads up to 180° of left/right head movement from MediaPipe's transform. */
export function readFacialPose(
  matrix: ArrayLike<number> | undefined,
  mirrored = true,
): HeadPose {
  if (!matrix || matrix.length < 16) return { ...NEUTRAL_POSE };
  const r00 = matrix[0];
  const r02 = matrix[8];
  const r12 = matrix[9];
  if (
    r00 === undefined || r02 === undefined || r12 === undefined ||
    !Number.isFinite(r00) || !Number.isFinite(r02) || !Number.isFinite(r12)
  ) {
    return { ...NEUTRAL_POSE };
  }

  const yaw = (Math.atan2(r02, r00) * 180) / Math.PI;
  const pitch = (Math.asin(clamp(-r12, -1, 1)) * 180) / Math.PI;
  return {
    yaw: clamp(mirrored ? -yaw : yaw, -80, 80),
    pitch: clamp(pitch, -25, 25),
  };
}

/**
 * Shared projection keeps live and downloaded previews aligned. The front rim
 * already foreshortens through iris distance; these values add the visible
 * temple length, directional light, and moving reflections of a head turn.
 */
export function getGlassesProjection(fit: GlassesFit) {
  const yaw = clamp(fit.yaw, -80, 80);
  const yawRadians = (yaw * Math.PI) / 180;
  const turn = Math.abs(yaw) / 80;
  const frontScale = Math.max(0.18, Math.cos(yawRadians));
  const sideShade = turn * 0.32;

  return {
    skew: Math.sin(yawRadians) * 7,
    verticalScale: 1 - Math.abs(fit.pitch) * 0.0025,
    templeLength: 8 + (Math.abs(Math.sin(yawRadians)) * 45) / frontScale,
    templeLift: 8 + turn * 12,
    leftTemple: clamp(0.82 + (yaw > 0 ? turn * 0.18 : -turn * 0.72), 0.08, 1),
    rightTemple: clamp(0.82 + (yaw < 0 ? turn * 0.18 : -turn * 0.72), 0.08, 1),
    glareShift: -yaw * 0.12,
    noseShift: yaw * 0.12,
    shadeLeft: yaw > 0 ? 0.025 : sideShade,
    shadeRight: yaw > 0 ? sideShade : 0.025,
  };
}

/**
 * Maps iris landmarks through the video's object-fit: cover crop, then mirrors
 * them to match the front-camera preview. The width follows typical full-frame
 * proportions, while a small downward offset places pupils above lens center.
 */
export function calculateGlassesFit(
  leftEye: GlassesPoint,
  rightEye: GlassesPoint,
  video: VideoSize,
  viewport: VideoSize,
  sizeScale = 1,
  mirrored = true,
  pose: HeadPose = NEUTRAL_POSE,
): GlassesFit | null {
  if (
    video.width <= 0 ||
    video.height <= 0 ||
    viewport.width <= 0 ||
    viewport.height <= 0 ||
    sizeScale <= 0
  ) {
    return null;
  }

  const scale = Math.max(viewport.width / video.width, viewport.height / video.height);
  const offsetX = (viewport.width - video.width * scale) / 2;
  const offsetY = (viewport.height - video.height * scale) / 2;
  const mapPoint = (point: GlassesPoint) => {
    const unmirroredX = point.x * video.width * scale + offsetX;
    return {
      x: mirrored ? viewport.width - unmirroredX : unmirroredX,
      y: point.y * video.height * scale + offsetY,
    };
  };

  const left = mapPoint(leftEye);
  const right = mapPoint(rightEye);
  const dx = right.x - left.x;
  const dy = right.y - left.y;
  const eyeDistance = Math.hypot(dx, dy);
  if (!Number.isFinite(eyeDistance) || eyeDistance < 2) return null;

  let angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  // Mirroring reverses the eye order. Normalize to an equivalent upright frame
  // instead of rotating asymmetric styles such as cat-eye upside down.
  if (angle > 90) angle -= 180;
  if (angle < -90) angle += 180;

  return {
    x: (left.x + right.x) / 2,
    y: (left.y + right.y) / 2 + eyeDistance * FRAME_VERTICAL_EYE_OFFSET,
    width: eyeDistance * FRAME_WIDTH_EYE_RATIO * sizeScale,
    angle,
    yaw: clamp(pose.yaw, -80, 80),
    pitch: clamp(pose.pitch, -25, 25),
  };
}

function normalizeAngle(angle: number) {
  return ((angle + 540) % 360) - 180;
}

/**
 * Time-based exponential smoothing keeps movement responsive at different
 * frame rates. Position, size, rotation, and head pose settle separately to
 * reduce jitter without making the frames feel detached from quick movement.
 */
export function smoothGlassesFit(
  current: GlassesFit | null,
  target: GlassesFit,
  elapsedMs: number,
): GlassesFit {
  if (!current || elapsedMs >= 120) return { ...target };
  if (elapsedMs <= 0) return { ...current };

  const positionAmount = 1 - Math.exp(-elapsedMs / 55);
  const sizeAmount = 1 - Math.exp(-elapsedMs / 80);
  const angleAmount = 1 - Math.exp(-elapsedMs / 65);
  const poseAmount = 1 - Math.exp(-elapsedMs / 70);
  const angleDelta = normalizeAngle(target.angle - current.angle);

  return {
    x: current.x + (target.x - current.x) * positionAmount,
    y: current.y + (target.y - current.y) * positionAmount,
    width: current.width + (target.width - current.width) * sizeAmount,
    angle: normalizeAngle(current.angle + angleDelta * angleAmount),
    yaw: current.yaw + (target.yaw - current.yaw) * poseAmount,
    pitch: current.pitch + (target.pitch - current.pitch) * poseAmount,
  };
}
