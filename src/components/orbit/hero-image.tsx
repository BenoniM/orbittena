import { useEffect, useRef, useState, type RefObject } from "react";
import { getHeroImageSource } from "@/lib/hero-images";

export function HeroImage({
  src,
  alt,
  className = "reference-background",
  priority = false,
  sizes = "100vw",
  imageRef,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  imageRef?: RefObject<HTMLImageElement | null>;
}) {
  const localRef = useRef<HTMLImageElement>(null);
  const ref = imageRef ?? localRef;
  const [loadedSrc, setLoadedSrc] = useState("");
  const image = getHeroImageSource(src);
  const loaded = loadedSrc === src;

  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoadedSrc(src);
  }, [src, ref]);

  return (
    <>
      {image && !loaded && (
        <img
          className={`${className} hero-image-placeholder`}
          src={image.placeholder}
          alt=""
          aria-hidden="true"
          width={image.width}
          height={image.height}
          loading={priority ? "eager" : "lazy"}
        />
      )}
      <img
        ref={ref}
        className={className}
        src={src}
        srcSet={image?.srcSet}
        sizes={image ? sizes : undefined}
        alt={alt}
        width={image?.width ?? 1440}
        height={image?.height ?? 809}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onLoad={() => setLoadedSrc(src)}
        data-hero-image="true"
        data-loaded={loaded}
      />
    </>
  );
}