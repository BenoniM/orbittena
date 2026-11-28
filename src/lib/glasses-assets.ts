import type { FrameId } from "@/lib/glasses";
import rectangle from "@/assets/glasses/rectangle.webp";
import round from "@/assets/glasses/round.webp";
import catEye from "@/assets/glasses/cat-eye.webp";
import aviator from "@/assets/glasses/aviator.webp";
import square from "@/assets/glasses/square.webp";
import browline from "@/assets/glasses/browline.webp";
import oval from "@/assets/glasses/oval.webp";
import geometric from "@/assets/glasses/geometric.webp";

export const GLASSES_FRAME_IMAGES: Record<
  FrameId,
  { src: string; width: number; height: number }
> = {
  rectangle: { src: rectangle, width: 1200, height: 372 },
  round: { src: round, width: 1200, height: 483 },
  "cat-eye": { src: catEye, width: 1200, height: 403 },
  aviator: { src: aviator, width: 1200, height: 469 },
  square: { src: square, width: 1200, height: 418 },
  browline: { src: browline, width: 1200, height: 397 },
  oval: { src: oval, width: 1200, height: 347 },
  geometric: { src: geometric, width: 1200, height: 419 },
};
