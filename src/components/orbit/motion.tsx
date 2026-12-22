import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { EyeArrow } from "@/components/orbit/eye-arrow";
import { HeroImage } from "@/components/orbit/hero-image";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function MotionSetup() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("motion-ready");

    let raf = 0;
    const update = () => {
      raf = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0);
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
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div className="scroll-progress-bar" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

type RevealVariant = "fade-up" | "clip-up" | "curtain" | "slide-right" | "rule";

export function Reveal({
  children,
  variant = "fade-up",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) {
      setVisible(true);
      return;
    }
    const check = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.96) {
        setVisible(true);
        return true;
      }
      return false;
    };
    if (check()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries.some(
            (entry) => entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight,
          )
        ) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -20px 0px" },
    );
    observer.observe(el);
    const onScroll = () => {
      if (check()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal reveal--${variant} ${visible ? "is-visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export function CountUp({ target, pad = 2 }: { target: number; pad?: number }) {
  const ref = useRef<HTMLElement>(null);
  const [value, setValue] = useState(target);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || animated.current) return;

    const start = () => {
      if (animated.current) return;
      animated.current = true;
      const duration = 700;
      const startTime = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setValue(Math.max(0, Math.round(eased * target)));
        if (t < 1) window.requestAnimationFrame(tick);
      };
      setValue(0);
      window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          start();
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <strong ref={ref}>{String(value).padStart(pad, "0")}</strong>;
}

export function ParallaxBackground({
  src,
  alt,
  priority = false,
  strength = 48,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  strength?: number;
}) {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const parent = el.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (rect.bottom < 0 || rect.top > vh) return;
      const ratio = (rect.top + rect.height / 2 - vh / 2) / vh;
      const offset = Math.max(-strength, Math.min(strength, ratio * -strength));
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.08)`;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [strength]);

  return <HeroImage imageRef={ref} src={src} alt={alt} priority={priority} />;
}

export function HeroStripeTransition() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const hero = el.parentElement;
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const travel = Math.max(1, rect.height * 0.72);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      el.style.setProperty("--stripe-p", progress.toFixed(4));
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
  }, []);

  return <div ref={ref} className="stripe-transition" aria-hidden="true" />;
}

export function IdeaScrollSection({
  imageSrc,
  imageAlt,
  storyTitle1,
  storyTitle2,
  storyP1,
  storyP2,
  cta,
  ideaTitle1,
  ideaTitle2,
  ideaTitle3,
}: {
  imageSrc: string;
  imageAlt: string;
  storyTitle1: string;
  storyTitle2: string;
  storyP1: string;
  storyP2: string;
  cta: ReactNode;
  ideaTitle1: string;
  ideaTitle2: string;
  ideaTitle3: string;
}) {
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = stage.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / scrollable));

      const storyFade = Math.min(1, Math.max(0, (p - 0.04) / 0.2));
      const storyOpacity = 1 - storyFade;

      const boxRaw = Math.min(1, Math.max(0, (p - 0.24) / 0.62));
      const boxT =
        boxRaw < 0.5 ? 4 * boxRaw * boxRaw * boxRaw : 1 - Math.pow(-2 * boxRaw + 2, 3) / 2;

      const outerInset = 15.5 * boxT;
      const innerSize = 70.5 * boxT;
      const finalOpacity = Math.min(1, Math.max(0, (p - 0.52) / 0.22));

      stage.style.setProperty("--story-opacity", storyOpacity.toFixed(4));
      stage.style.setProperty("--story-y", `${(-16 * storyFade).toFixed(1)}px`);
      stage.style.setProperty("--outer-inset", `${outerInset.toFixed(3)}%`);
      stage.style.setProperty("--inner-size", `${innerSize.toFixed(3)}%`);
      stage.style.setProperty("--final-opacity", finalOpacity.toFixed(4));
      stage.dataset["storyHidden"] = storyOpacity <= 0.02 ? "true" : "false";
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
  }, []);

  return (
    <section ref={stageRef} className="idea-scroll-stage">
      <div className="idea-sticky-viewport">
        <img
          className="idea-bg-photo"
          src={imageSrc}
          alt={imageAlt}
          width="1600"
          height="915"
          loading="lazy"
        />
        <div className="idea-bg-overlay" aria-hidden="true" />
        <div className="idea-story-layer">
          <div className="idea-story-content">
            <h2>
              {storyTitle1}
              <br />
              <span>{storyTitle2}</span>
            </h2>
            <p>{storyP1}</p>
            <p>{storyP2}</p>
            {cta}
          </div>
        </div>
        <div className="idea-frame-mask" aria-hidden="true" />
        <div className="idea-center-box" aria-hidden="true" />
        <div className="idea-final-text">
          <h2>
            {ideaTitle1}
            <br />
            {ideaTitle2}
            <br />
            {ideaTitle3}
          </h2>
        </div>
      </div>
    </section>
  );
}

export interface PickPathItem {
  title: string;
  text: string;
  to: "/services" | "/specialists" | "/faq" | "/contact";
  imageSrc: string;
}

export function PickPathScrollSection({
  title,
  paths,
  backgroundSrc,
}: {
  title: string;
  paths: PickPathItem[];
  backgroundSrc?: string;
}) {
  const stageRef = useRef<HTMLElement>(null);
  const [activeFloat, setActiveFloat] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = stage.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / scrollable));
      const maxIndex = Math.max(1, paths.length - 1);
      setActiveFloat(p * maxIndex);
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
  }, [paths.length]);

  return (
    <section ref={stageRef} className="path-scroll-stage">
      <div className="path-sticky-viewport">
        {backgroundSrc ? <ParallaxBackground src={backgroundSrc} alt="" strength={28} /> : null}
        <div className="path-stage-title">
          <h2>{title}</h2>
        </div>
        <div className="path-stage-cards">
          {paths.map((path, index) => {
            const delta = index - activeFloat;
            const absDelta = Math.abs(delta);
            const scale = 1 - Math.min(0.08, absDelta * 0.04);
            const opacity = Math.max(0, 1 - Math.max(0, absDelta - 1.15) * 1.4);
            const isActive = absDelta < 0.5;

            return (
              <Link
                key={path.to}
                to={path.to}
                className={`path-scroll-card ${isActive ? "is-active" : ""}`}
                style={{
                  transform: `translate3d(calc(-50% + ${delta * 36}vw), calc(-50% + ${delta * 46}vh), 0) scale(${scale.toFixed(3)})`,
                  opacity: opacity.toFixed(3),
                  zIndex: Math.round(10 - absDelta * 2),
                }}
              >
                <img
                  className="path-scroll-card-bg"
                  src={path.imageSrc}
                  alt={path.title}
                  loading="lazy"
                />
                <div className="path-scroll-card-scrim" aria-hidden="true" />
                <div className="path-scroll-card-inner">
                  <div className="path-scroll-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="path-scroll-card-content">
                    <h3>{path.title}</h3>
                    <p>{path.text}</p>
                    <span className="path-scroll-card-cta">
                      <EyeArrow direction="right" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export interface ServiceScrollItem {
  slug: string;
  name: string;
  description: string;
  imageSrc: string;
}

export function ServiceScrollSection({
  title,
  items,
  learnMoreLabel,
}: {
  title?: string;
  items: ServiceScrollItem[];
  learnMoreLabel: string;
}) {
  const stageRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) return;

    let raf = 0;
    let target = 0;
    let current = 0;
    let initialized = false;

    const measureTarget = () => {
      const rect = stage.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      target = Math.min(1, Math.max(0, -rect.top / scrollable));
    };

    const tick = () => {
      raf = 0;
      const diff = target - current;
      if (Math.abs(diff) < 0.0004) {
        current = target;
        setProgress(current);
        return;
      }
      current += diff * 0.12;
      setProgress(current);
      raf = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      measureTarget();
      if (!initialized) {
        initialized = true;
        current = target;
        setProgress(current);
        return;
      }
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const maxIndex = Math.max(1, items.length - 1);
  const activeFloat = progress * maxIndex;

  return (
    <div className={title ? "section pb-0" : undefined}>
      {title && (
        <div className="container">
          <div className="section-header mb-4">
            <h2>{title}</h2>
          </div>
        </div>
      )}
      <section
        ref={stageRef}
        className="service-scroll-stage"
        style={items.length > 6 ? { height: `${items.length * 95}vh` } : undefined}
      >
      <div className="service-sticky-viewport">
        <div className="container service-scroll-grid">
          <div className="service-scroll-media-col">
            <div className="service-scroll-media-frame">
              {items.map((item, index) => {
                const raw =
                  index === 0 ? 1 : Math.min(1, Math.max(0, activeFloat - (index - 1)));
                // smoothstep cubic easing for fluid clip reveal
                const eased = raw * raw * (3 - 2 * raw);
                const centerInset = index === 0 ? 0 : (1 - eased) * 50;
                const scale = index === 0 ? 1 : 1.05 - eased * 0.05;
                return (
                  <img
                    key={item.slug}
                    src={item.imageSrc}
                    alt={item.name}
                    className="service-scroll-photo"
                    style={{
                      clipPath:
                        index === 0 ? "inset(0%)" : `inset(${centerInset.toFixed(2)}%)`,
                      transform: `scale(${scale.toFixed(4)})`,
                      opacity: index === 0 || raw > 0.005 ? 1 : 0,
                      zIndex: index + 1,
                    }}
                    loading="lazy"
                  />
                );
              })}
            </div>
          </div>

          <div className="service-scroll-text-col">
            {items.map((item, index) => {
              const delta = index - activeFloat;
              const absDelta = Math.abs(delta);
              const isActive = absDelta < 0.5;
              const opacity = Math.pow(Math.max(0, 1 - absDelta * 1.15), 1.6);
              const yPct = delta * 46;

              return (
                <div
                  key={item.slug}
                  className={`service-scroll-text-item ${isActive ? "is-active" : ""}`}
                  style={{
                    transform: `translate3d(0, calc(-50% + ${yPct.toFixed(2)}vh), 0)`,
                    opacity: opacity.toFixed(3),
                  }}
                >
                  <div className="service-scroll-counter">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span className="service-scroll-counter-sep">
                      {" / "}
                      {String(items.length).padStart(2, "0")}
                    </span>
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <Link
                    to={`/services/${item.slug}`}
                    className="service-scroll-cta"
                  >
                    {learnMoreLabel} <EyeArrow direction="right" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
