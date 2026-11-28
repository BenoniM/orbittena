import { forwardRef, type CSSProperties } from "react";
import type { FrameId } from "@/lib/glasses";
import { GLASSES_FRAME_IMAGES } from "@/lib/glasses-assets";

type GlassesFrameProps = {
  id: FrameId;
  title?: string;
  className?: string;
  style?: CSSProperties;
};

export const GlassesFrame = forwardRef<HTMLImageElement, GlassesFrameProps>(function GlassesFrame(
  { id, title, className, style },
  ref,
) {
  const image = GLASSES_FRAME_IMAGES[id];

  return (
    <img
      ref={ref}
      className={className}
      data-frame={id}
      src={image.src}
      width={image.width}
      height={image.height}
      alt={title ?? ""}
      aria-hidden={title ? undefined : true}
      style={style}
      loading="eager"
      decoding="async"
      draggable={false}
    />
  );
});

export function GlassesLensGlare({ id }: { id: FrameId }) {
  return (
    <span className="try-on-lens-glare" data-frame={id} aria-hidden="true">
      <span className="try-on-lens try-on-lens-left" />
      <span className="try-on-lens try-on-lens-right" />
    </span>
  );
}

export function GlassesFrameLighting({ id }: { id: FrameId }) {
  const image = GLASSES_FRAME_IMAGES[id];
  const mask = `url("${image.src}")`;
  return (
    <span
      className="try-on-frame-lighting"
      style={{ WebkitMaskImage: mask, maskImage: mask }}
      aria-hidden="true"
    />
  );
}
