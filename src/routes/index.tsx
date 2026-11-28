import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { images, pageHead, services } from "@/lib/orbit";
import background from "@/assets/architectural-hero.webp.asset.json";
import {
  SpecialistGrid,
  Journey,
  FAQList,
  SectionBoundary,
} from "@/components/orbit/site";
import {
  Reveal,
  CountUp,
  ParallaxBackground,
  HeroStripeTransition,
  IdeaScrollSection,
  PickPathScrollSection,
  ServiceScrollSection,
} from "@/components/orbit/motion";
import { EyeExplorer3D } from "@/components/orbit/eye-explorer";
import { TryOnPromo } from "@/components/orbit/try-on-promo";
import { useI18n } from "@/lib/i18n";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Eye clinic in Addis Ababa — Shola Megenagna",
      "Orbit Eye Center in Shola Megenagna, Addis Ababa offers eye examinations, glasses, retina, glaucoma, cataract and children’s eye care. Plan your specialist visit.",
      images.hero,
    ),
  component: Home,
});
const PATH_IMAGES = [
  "https://images.pexels.com/photos/5752263/pexels-photo-5752263.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/5996704/pexels-photo-5996704.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/5965843/pexels-photo-5965843.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/5997992/pexels-photo-5997992.jpeg?auto=compress&cs=tinysrgb&w=1200",
];

const FOCUS_EDITORIAL_IMAGES = {
  topRight:
    "https://images.pexels.com/photos/5752265/pexels-photo-5752265.jpeg?auto=compress&cs=tinysrgb&w=1200",
  anatomyLeft:
    "https://images.pexels.com/photos/30438344/pexels-photo-30438344.jpeg?auto=compress&cs=tinysrgb&w=1200",
  tryOnRight:
    "https://images.pexels.com/photos/5752315/pexels-photo-5752315.jpeg?auto=compress&cs=tinysrgb&w=1200",
};

const SERVICE_SCROLL_IMAGES = [
  "https://images.pexels.com/photos/12257633/pexels-photo-12257633.jpeg",
  "https://images.pexels.com/photos/6749740/pexels-photo-6749740.jpeg",
  "https://images.pexels.com/photos/5201882/pexels-photo-5201882.jpeg",
  "https://images.pexels.com/photos/5752260/pexels-photo-5752260.jpeg",
  "https://images.pexels.com/photos/5996698/pexels-photo-5996698.jpeg",
  "https://images.pexels.com/photos/5996600/pexels-photo-5996600.jpeg",
];

function Home() {
  const { t } = useI18n();
  return (
    <>
      <section className="reference-hero">
        <ParallaxBackground
          src={images.hero}
          alt="Eye examination imagery preserved from Orbit’s original website"
          priority
          strength={36}
        />
        <div className="reference-tint" />
        <div className="container reference-hero-grid">
          <h1>
            <span className="hero-line">
              <span>{t.hero.line1}</span>
            </span>
            <span className="hero-line">
              <span>{t.hero.line2}</span>
            </span>
          </h1>
          <div className="reference-hero-links">
            <Link to="/services/$slug" params={{ slug: "eye-examinations" }}>
              {t.hero.linkExam}
            </Link>
            <Link to="/services/$slug" params={{ slug: "retina-care" }}>
              {t.hero.linkSpecialist}
            </Link>
            <Link to="/services/$slug" params={{ slug: "pediatric-eye-care" }}>
              {t.hero.linkKids}
            </Link>
            <Link className="reference-cta" to="/services">
              {t.hero.cta} <ArrowRight />
            </Link>
          </div>
        </div>
        <span className="hero-caption">{t.hero.caption}</span>
        <HeroStripeTransition />
      </section>
      <IdeaScrollSection
        imageSrc="https://images.pexels.com/photos/34093133/pexels-photo-34093133.jpeg"
        imageAlt="Eye care and clear vision at Orbit Eye Center"
        storyTitle1={t.home.storyTitle1}
        storyTitle2={t.home.storyTitle2}
        storyP1={t.home.storyP1}
        storyP2={t.home.storyP2}
        cta={
          <Link className="reference-cta" to="/about">
            {t.home.storyCta} <ArrowRight />
          </Link>
        }
        ideaTitle1={t.home.ideaTitle1}
        ideaTitle2={t.home.ideaTitle2}
        ideaTitle3={t.home.ideaTitle3}
      />
      <section className="focus-editorial-band">
        <div className="container">
          <div className="focus-editorial-top">
            <div className="focus-editorial-numbers">
              <div className="eyebrow">{t.home.focusEyebrow}</div>
            </div>
            <div className="focus-editorial-top-right">
              <Reveal variant="curtain" className="focus-editorial-photo focus-editorial-photo--top">
                <ParallaxBackground
                  src={FOCUS_EDITORIAL_IMAGES.topRight}
                  alt={t.home.focusEyebrow}
                  strength={32}
                />
              </Reveal>
              <div className="number-columns focus-editorial-stats">
                <Reveal variant="fade-up">
                  <CountUp target={4} />
                  <p>{t.home.statSpecialists}</p>
                </Reveal>
                <Reveal variant="fade-up" delay={120}>
                  <CountUp target={1} />
                  <p>{t.home.statFocus}</p>
                </Reveal>
              </div>
            </div>
          </div>
          <SectionBoundary>
            <EyeExplorer3D editorial editorialImageSrc={FOCUS_EDITORIAL_IMAGES.anatomyLeft} />
          </SectionBoundary>
          <SectionBoundary>
            <TryOnPromo editorial editorialImageSrc={FOCUS_EDITORIAL_IMAGES.tryOnRight} />
          </SectionBoundary>
        </div>
      </section>
      <SectionBoundary>
        <PickPathScrollSection
          title={t.home.pickPath}
          backgroundSrc={background.url}
          paths={t.home.paths.map((path, index) => ({
            ...path,
            imageSrc: PATH_IMAGES[index % PATH_IMAGES.length],
          }))}
        />
      </SectionBoundary>
      <SectionBoundary>
        <section>
          <Reveal variant="rule">
            <div className="editorial-title">
              <Reveal variant="clip-up">
                <h2>{t.home.eyeCareTitle}</h2>
              </Reveal>
              <div className="eyebrow">{t.home.ourServices}</div>
            </div>
          </Reveal>
          <div className="container">
            <div className="toolkit-intro">
              <Reveal variant="clip-up">
                <h2>
                  {t.home.toolkitTitle1}
                  <br />
                  {t.home.toolkitTitle2}
                </h2>
              </Reveal>
              <Reveal variant="fade-up" delay={110}>
                <p>{t.home.toolkitText}</p>
                <p className="parenthetical">{t.home.toolkitTag}</p>
              </Reveal>
            </div>
          </div>
          <ServiceScrollSection
            learnMoreLabel={t.common.learnMore}
            items={services.slice(0, 6).map((service, index) => {
              const copy = t.servicesText[service.slug];
              return {
                slug: service.slug,
                name: copy?.name ?? service.name,
                description: copy?.description ?? service.description,
                imageSrc: SERVICE_SCROLL_IMAGES[index % SERVICE_SCROLL_IMAGES.length],
              };
            })}
          />
          <div className="container">
            <Link className="text-link mt-8 mb-12" to="/services">
              {t.home.exploreAll} <ArrowRight />
            </Link>
          </div>
        </section>
      </SectionBoundary>
      <Journey />
      <section className="image-callout">
        <ParallaxBackground src={background.url} alt="" strength={44} />
        <div className="reference-tint" />
        <div className="container">
          <Reveal variant="clip-up">
            <h2>
              {t.home.callout1}
              <br />
              {t.home.callout2}
            </h2>
          </Reveal>
          <Reveal variant="fade-up" delay={100}>
            <p>{t.home.calloutSub}</p>
            <Link className="reference-cta" to="/appointment" search={{ service: "help" }}>
              {t.nav.appointment} <ArrowRight />
            </Link>
          </Reveal>
        </div>
        <div className="stripe-transition" />
      </section>
      <SectionBoundary>
        <section>
          <Reveal variant="rule">
            <div className="editorial-title">
              <Reveal variant="clip-up">
                <h2>{t.home.meetSpecialists}</h2>
              </Reveal>
              <div className="eyebrow">{t.home.yourGuides}</div>
            </div>
          </Reveal>
          <div className="container">
            <SpecialistGrid />
            <Link className="text-link mt-8 mb-12" to="/specialists">
              {t.home.meetTeam} <ArrowRight />
            </Link>
          </div>
        </section>
      </SectionBoundary>
      <section className="section soft-section faq-section">
        <div className="container">
          <Reveal variant="clip-up" className="faq-header">
            <h2>
              {t.home.faqTitle1} {t.home.faqTitle2}
            </h2>
          </Reveal>
          <Reveal variant="fade-up" delay={100}>
            <FAQList
              category={t.home.beforeVisit}
              action={
                <Link className="text-link" to="/faq">
                  {t.home.allFaqs} <ArrowRight />
                </Link>
              }
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
