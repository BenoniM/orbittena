import { Link } from "@tanstack/react-router";
import { ArrowRight, Camera, Sparkles } from "lucide-react";
import { HeroImage } from "@/components/orbit/hero-image";
import { GlassesFrame } from "@/components/orbit/glasses-frames";
import { Reveal, ParallaxBackground } from "@/components/orbit/motion";
import { images } from "@/lib/orbit";
import { useI18n } from "@/lib/i18n";

export function TryOnPromo({
  editorial = false,
  editorialImageSrc,
}: {
  editorial?: boolean;
  editorialImageSrc?: string;
} = {}) {
  const { t } = useI18n();

  const visual = (
    <Reveal variant="curtain" className="try-on-promo-visual">
      {editorialImageSrc ? (
        <ParallaxBackground
          src={editorialImageSrc}
          alt="Eyeglasses from Orbit’s optical service"
          strength={32}
        />
      ) : (
        <HeroImage
          src={images.optical}
          alt="Eyeglasses from Orbit’s optical service"
          sizes="(max-width: 900px) 100vw, 50vw"
        />
      )}
      <div className="try-on-promo-frame" aria-hidden="true">
        <GlassesFrame id="round" />
      </div>
      <span className="try-on-promo-badge"><Sparkles aria-hidden="true" /> {t.tryOn.onDevice}</span>
    </Reveal>
  );

  const copy = (
    <Reveal variant="fade-up" delay={100} className="try-on-promo-copy">
      {!editorial && <div className="eyebrow">{t.tryOn.homeEyebrow}</div>}
      <h2>{t.tryOn.homeTitle}</h2>
      <p>{t.tryOn.homeText}</p>
      <Link className="reference-cta" to="/try-on">
        <Camera aria-hidden="true" /> {t.tryOn.homeCta} <ArrowRight aria-hidden="true" />
      </Link>
    </Reveal>
  );

  if (editorial) {
    return (
      <div className="focus-editorial-pair focus-editorial-pair--right">
        <div aria-hidden="true" />
        <div className="focus-editorial-col">
          {visual}
          {copy}
        </div>
      </div>
    );
  }

  return (
    <section className="section soft-section faq-section try-on-promo-editorial">
      <div className="container">
        <Reveal variant="clip-up" className="faq-header">
          <h2>{t.tryOn.homeTitle}</h2>
        </Reveal>
        <div className="faq-grid">
          <Reveal variant="fade-up" className="faq-meta">
            <div className="faq-category-label">
              <span className="faq-bracket" aria-hidden="true">
                [-]
              </span>
              <span>{t.tryOn.homeEyebrow}</span>
            </div>
            <p className="approach-lead">{t.tryOn.homeText}</p>
            <div className="faq-list contact-rows">
              <div className="approach-row">
                <span>{t.tryOn.onDevice} · 180°</span>
                <span className="faq-toggle" aria-hidden="true">
                  [01]
                </span>
              </div>
            </div>
            <Link className="reference-cta try-on-promo-cta" to="/try-on">
              <Camera aria-hidden="true" /> {t.tryOn.homeCta} <ArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
          <div className="try-on-promo-editorial-visual">{visual}</div>
        </div>
      </div>
    </section>
  );
}
