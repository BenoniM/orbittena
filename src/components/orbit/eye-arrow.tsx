import { useEffect, useRef, type MutableRefObject } from "react";

export type EyeArrowDirection = "down" | "up" | "right" | "left" | "up-right";

const ROTATION_BY_DIRECTION: Record<EyeArrowDirection, number> = {
  down: 0,
  left: 90,
  up: 180,
  right: -90,
  "up-right": -135,
};

const BLINK_ONLY_DIRECTIONS = new Set<EyeArrowDirection>([
  "left",
  "right",
  "up-right",
]);

interface EyeParts {
  tip: SVGPathElement | null;
  cap: SVGPathElement | null;
  stem: SVGLineElement | null;
}

/** Applies morph state `v` in [-1, 1] (0 = closed blink line) to the eye SVG parts. */
function applyEyeMorph(v: number, { tip, cap, stem }: EyeParts) {
  const tipEndY = 12 + v * 3;
  const cy = 12 + v * 11;
  const capEndY = 12 - v * 5;
  const capCy = 12 - v * 9;
  const stemHalf = Math.abs(v) * 1.8;
  const y1 = 12 - stemHalf;
  const y2 = 12 + stemHalf;

  if (tip) {
    tip.setAttribute(
      "d",
      `M3 ${tipEndY.toFixed(2)}Q12 ${cy.toFixed(2)} 21 ${tipEndY.toFixed(2)}`,
    );
  }
  if (cap) {
    cap.setAttribute(
      "d",
      `M8 ${capEndY.toFixed(2)}Q12 ${capCy.toFixed(2)} 16 ${capEndY.toFixed(2)}`,
    );
  }
  if (stem) {
    stem.setAttribute("y1", y1.toFixed(2));
    stem.setAttribute("y2", y2.toFixed(2));
    stem.style.opacity = Math.abs(v) < 0.03 ? "0" : "1";
  }
}

/**
 * Animates an eye blink from `start` through a closed horizontal line (0) to `target`.
 * Pass `start === target` to blink in place without changing direction.
 */
function animateEyeBlink(
  start: number,
  target: number,
  duration: number,
  rafRef: MutableRefObject<number>,
  onUpdate: (v: number) => void,
) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    onUpdate(target);
    return;
  }

  const startTime = performance.now();

  const tick = (now: number) => {
    const t = Math.min(1, (now - startTime) / duration);
    let v: number;

    if (t < 0.43) {
      // Phase 1: eye blinks shut — both curves and iris stay locked together
      const p = t / 0.43;
      v = start * (1 - p * p);
    } else if (t <= 0.57) {
      // Phase 2: hold as a straight blink line
      v = 0;
    } else {
      // Phase 3: eye opens — curves and iris stay locked together
      const p = (t - 0.57) / 0.43;
      v = target * (1 - (1 - p) * (1 - p));
    }

    onUpdate(v);
    if (t < 1) {
      rafRef.current = window.requestAnimationFrame(tick);
    } else {
      rafRef.current = 0;
    }
  };

  if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
  rafRef.current = window.requestAnimationFrame(tick);
}

/**
 * Eye-shaped Orbit arrow. Direction rotation is applied to the inner <g> so
 * CSS hover transforms on the parent <svg> never clobber orientation.
 * Left, right, and diagonal arrows blink in place on hover without changing direction.
 */
export function EyeArrow({
  direction = "right",
  className = "",
}: {
  direction?: EyeArrowDirection;
  className?: string;
}) {
  const angle = ROTATION_BY_DIRECTION[direction];
  const shouldBlink = BLINK_ONLY_DIRECTIONS.has(direction);
  const svgRef = useRef<SVGSVGElement>(null);
  const capRef = useRef<SVGPathElement>(null);
  const stemRef = useRef<SVGLineElement>(null);
  const tipRef = useRef<SVGPathElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const svg = svgRef.current;
    if (!shouldBlink || !svg) return;

    const trigger =
      svg.closest(
        "a, button, [role='button'], .path-card, .service-item, .specialist-card",
      ) ?? svg;

    const handleMouseEnter = () => {
      if (rafRef.current) return;
      animateEyeBlink(1, 1, 550, rafRef, (v) =>
        applyEyeMorph(v, {
          tip: tipRef.current,
          cap: capRef.current,
          stem: stemRef.current,
        }),
      );
    };

    trigger.addEventListener("mouseenter", handleMouseEnter);
    return () => {
      trigger.removeEventListener("mouseenter", handleMouseEnter);
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      applyEyeMorph(1, {
        tip: tipRef.current,
        cap: capRef.current,
        stem: stemRef.current,
      });
    };
  }, [shouldBlink]);

  return (
    <svg
      ref={svgRef}
      className={`eye-arrow ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g transform={angle ? `rotate(${angle} 12 12)` : undefined}>
        <path ref={capRef} d="M8 7Q12 3 16 7" />
        <line ref={stemRef} x1="12" y1="10.2" x2="12" y2="13.8" />
        <path ref={tipRef} d="M3 15Q12 23 21 15" />
      </g>
    </svg>
  );
}

/**
 * Animated blinking eye-shaped arrow for expandable toggles.
 * Morphs down -> flat horizontal blink line -> up (and vice versa).
 */
export function ProcessArrow({ isOpen }: { isOpen: boolean }) {
  const stemRef = useRef<SVGLineElement>(null);
  const capRef = useRef<SVGPathElement>(null);
  const tipRef = useRef<SVGPathElement>(null);
  const initialV = useRef<number>(isOpen ? -1 : 1).current;
  const currentRef = useRef<number>(initialV);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const target = isOpen ? -1 : 1;
    const start = currentRef.current;
    if (start === target) return;

    animateEyeBlink(start, target, 950, rafRef, (v) => {
      currentRef.current = v;
      applyEyeMorph(v, {
        tip: tipRef.current,
        cap: capRef.current,
        stem: stemRef.current,
      });
    });

    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [isOpen]);

  const initialTipEndY = 12 + initialV * 3;
  const initialCy = 12 + initialV * 11;
  const initialCapEndY = 12 - initialV * 5;
  const initialCapCy = 12 - initialV * 9;
  const initialStemHalf = Math.abs(initialV) * 1.8;

  return (
    <svg
      className="process-arrow eye-arrow"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        ref={capRef}
        className="process-arrow-cap"
        d={`M8 ${initialCapEndY}Q12 ${initialCapCy} 16 ${initialCapEndY}`}
      />
      <line
        ref={stemRef}
        className="process-arrow-stem"
        x1="12"
        y1={12 - initialStemHalf}
        x2="12"
        y2={12 + initialStemHalf}
      />
      <path
        ref={tipRef}
        className="process-arrow-tip"
        d={`M3 ${initialTipEndY}Q12 ${initialCy} 21 ${initialTipEndY}`}
      />
    </svg>
  );
}
