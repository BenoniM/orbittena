import {
  getGlassesProjection,
  type FrameId,
  type GlassesFit,
} from "@/lib/glasses";

type FrameFinish = { value: string; filter: string };
type GlassesProjection = ReturnType<typeof getGlassesProjection>;

function traceLens(
  context: CanvasRenderingContext2D,
  id: FrameId,
  centerX: number,
  centerY: number,
  radiusX: number,
  radiusY: number,
) {
  const left = centerX - radiusX;
  const top = centerY - radiusY;
  context.beginPath();
  if (id === "rectangle" || id === "square" || id === "browline") {
    context.roundRect(left, top, radiusX * 2, radiusY * 2, radiusX * 0.2);
  } else if (id === "geometric") {
    context.moveTo(centerX - radiusX * 0.55, top);
    context.lineTo(centerX + radiusX * 0.55, top);
    context.lineTo(centerX + radiusX, centerY - radiusY * 0.45);
    context.lineTo(centerX + radiusX * 0.75, centerY + radiusY * 0.7);
    context.lineTo(centerX, centerY + radiusY);
    context.lineTo(centerX - radiusX * 0.75, centerY + radiusY * 0.7);
    context.lineTo(centerX - radiusX, centerY - radiusY * 0.45);
    context.closePath();
  } else if (id === "cat-eye") {
    context.moveTo(left, top + radiusY * 0.2);
    context.lineTo(left + radiusX * 2, top + radiusY * 0.55);
    context.lineTo(centerX + radiusX * 0.7, centerY + radiusY);
    context.lineTo(centerX - radiusX * 0.65, centerY + radiusY * 0.85);
    context.closePath();
  } else {
    context.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, Math.PI * 2);
  }
}

function drawLensReflections(
  context: CanvasRenderingContext2D,
  id: FrameId,
  width: number,
  height: number,
  projection: GlassesProjection,
) {
  context.save();
  context.globalCompositeOperation = "screen";
  context.translate(projection.glareShift * (width / 300), 0);
  for (const centerX of [width * 0.265, width * 0.735]) {
    const centerY = height * 0.49;
    const radiusX = width * 0.18;
    const radiusY = height * 0.32;
    context.save();
    traceLens(context, id, centerX, centerY, radiusX, radiusY);
    context.clip();
    const gradient = context.createLinearGradient(
      centerX - radiusX,
      centerY - radiusY,
      centerX + radiusX,
      centerY + radiusY,
    );
    gradient.addColorStop(0, "rgba(255,255,255,0)");
    gradient.addColorStop(0.34, "rgba(255,255,255,0.015)");
    gradient.addColorStop(0.46, "rgba(255,255,255,0.18)");
    gradient.addColorStop(0.53, "rgba(255,255,255,0.045)");
    gradient.addColorStop(0.66, "rgba(255,255,255,0)");
    context.fillStyle = gradient;
    context.fillRect(centerX - radiusX, centerY - radiusY, radiusX * 2, radiusY * 2);
    context.restore();
  }
  context.restore();
}

function drawTemples(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  finish: FrameFinish,
  projection: GlassesProjection,
) {
  const length = width * (projection.templeLength / 100);
  const lift = Math.tan((projection.templeLift * Math.PI) / 180) * length;
  for (const side of [-1, 1]) {
    context.save();
    context.strokeStyle = finish.value;
    context.globalAlpha = side < 0 ? projection.leftTemple : projection.rightTemple;
    context.lineWidth = Math.max(1.5, width * 0.007);
    context.lineCap = "round";
    context.shadowColor = "rgba(0,0,0,0.2)";
    context.shadowBlur = width * 0.008;
    context.shadowOffsetY = height * 0.018;
    context.beginPath();
    context.moveTo(side * width * 0.485, -height * 0.13);
    context.lineTo(side * (width * 0.485 + length), -height * 0.13 - lift);
    context.stroke();
    context.restore();
  }
}

function drawNoseShadow(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  projection: GlassesProjection,
) {
  context.save();
  context.translate(projection.noseShift * (width / 300), height * 0.18);
  context.scale(1, 0.5);
  const radius = width * 0.105;
  const gradient = context.createRadialGradient(0, 0, 0, 0, 0, radius);
  gradient.addColorStop(0, "rgba(0,0,0,0.16)");
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  context.fillStyle = gradient;
  context.fillRect(-radius, -radius, radius * 2, radius * 2);
  context.restore();
}

function createShadedFrame(
  frame: HTMLImageElement,
  width: number,
  height: number,
  finish: FrameFinish,
  projection: GlassesProjection,
) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.ceil(width));
  canvas.height = Math.max(1, Math.ceil(height));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Frame rendering is unavailable");
  context.filter = finish.filter;
  context.drawImage(frame, 0, 0, width, height);
  context.filter = "none";
  context.globalCompositeOperation = "source-atop";
  const lighting = context.createLinearGradient(0, 0, width, 0);
  lighting.addColorStop(0, `rgba(0,0,0,${projection.shadeLeft})`);
  lighting.addColorStop(0.48, "rgba(0,0,0,0)");
  lighting.addColorStop(1, `rgba(0,0,0,${projection.shadeRight})`);
  context.fillStyle = lighting;
  context.fillRect(0, 0, width, height);
  return canvas;
}

export function drawRealisticGlasses(
  context: CanvasRenderingContext2D,
  frame: HTMLImageElement,
  fit: GlassesFit,
  outputScale: number,
  id: FrameId,
  finish: FrameFinish,
) {
  const width = fit.width * outputScale;
  const height = width * (frame.naturalHeight / frame.naturalWidth);
  const projection = getGlassesProjection(fit);
  const shadedFrame = createShadedFrame(frame, width, height, finish, projection);

  context.save();
  context.translate(fit.x * outputScale, fit.y * outputScale);
  context.rotate((fit.angle * Math.PI) / 180);
  context.transform(
    1,
    Math.tan((projection.skew * Math.PI) / 180),
    0,
    projection.verticalScale,
    0,
    0,
  );
  drawTemples(context, width, height, finish, projection);
  drawNoseShadow(context, width, height, projection);

  context.save();
  context.shadowColor = "rgba(0,0,0,0.24)";
  context.shadowBlur = width * 0.012;
  context.shadowOffsetY = height * 0.025;
  context.drawImage(shadedFrame, -width / 2, -height / 2, width, height);
  context.restore();

  context.save();
  context.translate(-width / 2, -height / 2);
  drawLensReflections(context, id, width, height, projection);
  context.restore();
  context.restore();
}
