import { useEffect, useMemo, useRef } from "react";

export interface ScrollHeroImage {
  src: string;
  alt: string;
  objectPosition?: string;
}

interface CardSlot {
  x: number;
  y: number;
  w: number;
  aspect: string;
}

/**
 * Six distinct 7-slot layouts so each page has a visibly different scatter
 * while remaining ordered strictly from bottom-leftmost (0) to top-rightmost (6).
 */
const LAYOUT_VARIANTS: readonly (readonly CardSlot[])[] = [
  // 0: About
  [
    { x: 10, y: 71, w: 11.5, aspect: "4 / 3" },
    { x: 16, y: 46, w: 16, aspect: "16 / 10" },
    { x: 26, y: 58, w: 22.5, aspect: "16 / 10" },
    { x: 37, y: 24, w: 33.5, aspect: "16 / 10" },
    { x: 60, y: 53, w: 20, aspect: "4 / 3" },
    { x: 68, y: 13, w: 11, aspect: "4 / 3" },
    { x: 80, y: 8, w: 7.5, aspect: "4 / 3" },
  ],
  // 1: Services
  [
    { x: 8, y: 66, w: 12, aspect: "4 / 3" },
    { x: 19, y: 26, w: 15, aspect: "4 / 3" },
    { x: 24, y: 55, w: 23, aspect: "16 / 10" },
    { x: 40, y: 31, w: 32, aspect: "16 / 10" },
    { x: 58, y: 12, w: 14, aspect: "16 / 10" },
    { x: 64, y: 58, w: 19, aspect: "4 / 3" },
    { x: 78, y: 18, w: 9, aspect: "4 / 3" },
  ],
  // 2: Try Glasses
  [
    { x: 11, y: 74, w: 12.5, aspect: "16 / 10" },
    { x: 14, y: 38, w: 16.5, aspect: "4 / 3" },
    { x: 29, y: 18, w: 18, aspect: "16 / 10" },
    { x: 35, y: 40, w: 33, aspect: "16 / 10" },
    { x: 57, y: 63, w: 17.5, aspect: "4 / 3" },
    { x: 67, y: 22, w: 13.5, aspect: "4 / 3" },
    { x: 81, y: 10, w: 8, aspect: "4 / 3" },
  ],
  // 3: Specialists
  [
    { x: 9, y: 64, w: 12, aspect: "4 / 3" },
    { x: 18, y: 32, w: 16.5, aspect: "5 / 4" },
    { x: 27, y: 57, w: 19, aspect: "5 / 4" },
    { x: 41, y: 22, w: 28, aspect: "5 / 4" },
    { x: 56, y: 52, w: 19.5, aspect: "5 / 4" },
    { x: 71, y: 24, w: 13.5, aspect: "4 / 3" },
    { x: 80, y: 62, w: 10, aspect: "4 / 3" },
  ],
  // 4: Media
  [
    { x: 12, y: 70, w: 11, aspect: "4 / 3" },
    { x: 15, y: 22, w: 17, aspect: "16 / 10" },
    { x: 25, y: 50, w: 21, aspect: "4 / 3" },
    { x: 42, y: 36, w: 32.5, aspect: "16 / 10" },
    { x: 55, y: 11, w: 15, aspect: "4 / 3" },
    { x: 67, y: 56, w: 17.5, aspect: "16 / 10" },
    { x: 79, y: 16, w: 8.5, aspect: "4 / 3" },
  ],
  // 5: Contact
  [
    { x: 8, y: 72, w: 12, aspect: "16 / 10" },
    { x: 18, y: 44, w: 15.5, aspect: "4 / 3" },
    { x: 28, y: 62, w: 20.5, aspect: "16 / 10" },
    { x: 37, y: 25, w: 31, aspect: "16 / 10" },
    { x: 61, y: 45, w: 20, aspect: "4 / 3" },
    { x: 66, y: 12, w: 12.5, aspect: "16 / 10" },
    { x: 81, y: 24, w: 8, aspect: "4 / 3" },
  ],
  // 6: Appointment
  [
    { x: 9, y: 68, w: 11.5, aspect: "4 / 3" },
    { x: 16, y: 30, w: 16, aspect: "16 / 10" },
    { x: 27, y: 55, w: 21.5, aspect: "4 / 3" },
    { x: 39, y: 27, w: 31.5, aspect: "16 / 10" },
    { x: 59, y: 60, w: 18.5, aspect: "16 / 10" },
    { x: 69, y: 15, w: 12, aspect: "4 / 3" },
    { x: 80, y: 34, w: 8.5, aspect: "4 / 3" },
  ],
];

function capitalizeWords(text: string): string {
  return text.replace(
    /(^|\s)(\S)/g,
    (_, space: string, char: string) => `${space}${char.toUpperCase()}`,
  );
}

/**
 * Capitalizes every word and splits the title into 2 balanced lines
 * behind the scattered images in any locale.
 */
function splitTitleLines(title: string): string[] {
  const formatted = capitalizeWords(title.trim());
  const words = formatted.split(/\s+/).filter(Boolean);
  if (words.length <= 2) return [formatted];

  // Prefer splitting at a natural sentence/clause break near the middle
  const mid = formatted.length / 2;
  let bestIndex = 1;
  let bestScore = Infinity;

  let running = 0;
  for (let i = 0; i < words.length - 1; i++) {
    const word = words[i]!;
    running += (i > 0 ? 1 : 0) + word.length;
    const isPunctBreak = /[.,;!?]$/.test(word);
    const distance = Math.abs(running - mid) - (isPunctBreak ? 6 : 0);
    if (distance < bestScore) {
      bestScore = distance;
      bestIndex = i + 1;
    }
  }

  return [
    words.slice(0, bestIndex).join(" "),
    words.slice(bestIndex).join(" "),
  ];
}

export type ScrollHeroDesign = "scatter" | "gallery" | "fullbleed";

function resolveDesign(variant: number, design?: ScrollHeroDesign): ScrollHeroDesign {
  if (design) return design;
  if (variant === 1 || variant === 2) return "gallery";
  if (variant === 5 || variant === 6) return "fullbleed";
  return "scatter";
}

export function ScrollHero({
  title,
  images,
  variant = 0,
  design,
}: {
  title: string;
  images: ScrollHeroImage[];
  variant?: number;
  design?: ScrollHeroDesign;
}) {
  const activeDesign = resolveDesign(variant, design);
  const stageRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const titleLines = useMemo(() => splitTitleLines(title), [title]);
  const slots = LAYOUT_VARIANTS[variant % LAYOUT_VARIANTS.length] ?? LAYOUT_VARIANTS[0]!;
  const cards = useMemo(
    () =>
      images.slice(0, slots.length).map((img, i) => ({
        ...img,
        slot: slots[i]!,
      })),
    [images, slots],
  );

  useEffect(() => {
    if (activeDesign !== "scatter") return;
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const count = cards.length;
    const windowDuration = 0.28;
    const step = count > 1 ? (0.94 - windowDuration) / (count - 1) : 0;

    const update = () => {
      raf = 0;
      const rect = stage.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const travelX = Math.min(240, window.innerWidth * 0.18);
      const travelY = -Math.min(140, window.innerHeight * 0.16);

      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        const start = index * step;
        const rawLocal = (progress - start) / windowDuration;
        const local = Math.min(1, Math.max(0, rawLocal));

        // Moves prominently toward the top-right while scaling down to disappearance
        const eased = local * local * (3 - 2 * local);
        const moveX = eased * travelX;
        const moveY = eased * travelY;
        const scale = Math.max(0, 1 - eased);
        const opacity = eased > 0.85 ? Math.max(0, 1 - (eased - 0.85) / 0.15) : 1;

        card.style.transform = `translate3d(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.visibility = local >= 1 ? "hidden" : "visible";
      });
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [activeDesign, cards.length]);

  if (activeDesign === "gallery") {
    const count = images.length;
    const cols = count
      ? [
          [images[0 % count]!, images[5 % count]!],
          [images[1 % count]!, images[6 % count]!],
          [images[2 % count]!, images[0 % count]!],
          [images[3 % count]!, images[1 % count]!],
          [images[4 % count]!, images[2 % count]!],
        ]
      : [];
    return (
      <section className="gallery-hero" aria-label={title}>
        <div className="gallery-hero-sticky">
          <div className="container gallery-hero-header">
            <h1 className="gallery-hero-title">
              {titleLines.map((line, i) => (
                <span key={i}>{line}</span>
              ))}
            </h1>
          </div>
        </div>
        <div className="gallery-hero-columns" aria-hidden="true">
          {cols.map((col, colIdx) => (
            <div key={colIdx} className={`gallery-hero-col gallery-hero-col--${colIdx}`}>
              {col.map((img, rowIdx) => (
                <div key={`${img.src}-${colIdx}-${rowIdx}`} className="gallery-hero-tile">
                  <img
                    src={img.src}
                    alt={img.alt}
                    style={{ objectPosition: img.objectPosition ?? "center center" }}
                    loading={rowIdx === 0 ? "eager" : "lazy"}
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (activeDesign === "fullbleed") {
    const bg = images[0];
    return (
      <section className="fullbleed-hero" aria-label={title}>
        {bg && (
          <img
            src={bg.src}
            alt={bg.alt}
            className="fullbleed-hero-bg"
            style={{ objectPosition: bg.objectPosition ?? "center center" }}
            loading="eager"
            draggable={false}
          />
        )}
        <div className="fullbleed-hero-scrim" aria-hidden="true" />
        <div className="container fullbleed-hero-content">
          <h1 className="fullbleed-hero-title">{title}</h1>
        </div>
      </section>
    );
  }

  return (
    <section ref={stageRef} className="scroll-hero" aria-label={title}>
      <div className="scroll-hero-sticky">
        <div className="scroll-hero-stage-frame">
          <h1 className="scroll-hero-title">
            {titleLines.map((line, i) => (
              <span key={i} className="scroll-hero-line">
                {line}
              </span>
            ))}
          </h1>
          <div className="scroll-hero-cards" aria-hidden="true">
            {cards.map((card, index) => (
              <div
                key={`${card.src}-${index}`}
                ref={(el) => {
                  cardsRef.current[index] = el;
                }}
                className="scroll-hero-card"
                style={
                  {
                    "--card-x": `${card.slot.x}%`,
                    "--card-y": `${card.slot.y}%`,
                    "--card-w": `${card.slot.w}%`,
                  } as React.CSSProperties
                }
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  style={{
                    aspectRatio: card.slot.aspect,
                    objectPosition: card.objectPosition ?? "center center",
                  }}
                  loading={index < 4 ? "eager" : "lazy"}
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
