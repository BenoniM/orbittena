import { Link } from "react-router-dom";
import { EyeArrow } from "@/components/orbit/eye-arrow";
import { images, services } from "@/lib/orbit";
import background from "@/assets/architectural-hero.webp.asset.json";
import {
  SpecialistGrid,
  Journey,
  FAQList,
  SectionBoundary,
  SectionHeader,
} from "@/components/orbit/site";
import {
  Reveal,
  ParallaxBackground,
  HeroStripeTransition,
  IdeaScrollSection,
  PickPathScrollSection,
  ServiceScrollSection,
} from "@/components/orbit/motion";
import { useI18n } from "@/lib/i18n";
import { usePageHead } from "@/lib/usePageHead";

const PATH_IMAGES = [
  "https://images.pexels.com/photos/5752263/pexels-photo-5752263.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/5996704/pexels-photo-5996704.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/5965843/pexels-photo-5965843.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/15063360/pexels-photo-15063360.jpeg",
];

const FOCUS_SPLIT_IMAGE =
  "https://images.pexels.com/photos/5752315/pexels-photo-5752315.jpeg?auto=compress&cs=tinysrgb&w=1200";

const SERVICE_SCROLL_IMAGES = [
  "https://images.pexels.com/photos/12257633/pexels-photo-12257633.jpeg",
  "https://images.pexels.com/photos/6749740/pexels-photo-6749740.jpeg",
  "https://images.pexels.com/photos/5201882/pexels-photo-5201882.jpeg",
  "https://images.pexels.com/photos/5752260/pexels-photo-5752260.jpeg",
  "https://images.pexels.com/photos/5996698/pexels-photo-5996698.jpeg",
  "https://images.pexels.com/photos/5996600/pexels-photo-5996600.jpeg",
];

export default function Home() {
  const { t } = useI18n();
  const focusPart =
    t.eyeModel.parts.find((part) => part.id === "focus") ??
    t.eyeModel.parts[t.eyeModel.parts.length - 1];
  usePageHead(
    "Eye clinic in Addis Ababa — Shola Megenagna",
    "Orbit Eye Center in Shola Megenagna, Addis Ababa offers eye examinations, glasses, retina, glaucoma, cataract and children's eye care. Plan your specialist visit.",
  );
  return (
    <>
      <section className="reference-hero">
        <ParallaxBackground
          src={images.hero}
          alt="Eye examination imagery preserved from Orbit's original website"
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
            <Link to="/services/eye-examinations">
              {t.hero.linkExam}
            </Link>
            <Link to="/services/retina-care">
              {t.hero.linkSpecialist}
            </Link>
            <Link to="/services/pediatric-eye-care">
              {t.hero.linkKids}
            </Link>
            <Link className="reference-cta" to="/services">
              {t.hero.cta} <EyeArrow direction="right" />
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
            {t.home.storyCta} <EyeArrow direction="right" />
          </Link>
        }
        ideaTitle1={t.home.ideaTitle1}
        ideaTitle2={t.home.ideaTitle2}
        ideaTitle3={t.home.ideaTitle3}
      />
      <section className="focus-split-band">
        <div className="container reference-split">
          <div className="reference-picture">
            <Reveal variant="curtain" className="focus-split-media">
              <ParallaxBackground
                src={FOCUS_SPLIT_IMAGE}
                alt={t.tryOn.homeTitle}
                strength={28}
              />
            </Reveal>
          </div>
          <div className="reference-story">
            <Reveal variant="clip-up">
              <SectionHeader
                title={
                  <>
                    {focusPart.label}
                    <span> — {t.tryOn.homeTitle}</span>
                  </>
                }
                className="mb-4"
              />
            </Reveal>
            <Reveal variant="fade-up" delay={90}>
              <p>
                <strong>{focusPart.role}:</strong> {focusPart.detail}
              </p>
              <p>
                <strong>{t.tryOn.onDevice}:</strong> {t.tryOn.homeText}
              </p>
            </Reveal>
            <div className="focus-split-actions">
              <Link className="reference-cta" to="/try-on">
                {t.tryOn.homeCta} <EyeArrow direction="right" />
              </Link>
              <Link className="text-link" to={`/services/${focusPart.serviceSlug}`}>
                {t.eyeModel.exploreService} <EyeArrow direction="right" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <SectionBoundary>
        <PickPathScrollSection
          title={t.home.pickPath}
          backgroundSrc={background.url}
          paths={t.home.paths.map((path, index) => ({
            ...path,
            imageSrc: PATH_IMAGES[index % PATH_IMAGES.length] ?? PATH_IMAGES[0]!,
          }))}
        />
      </SectionBoundary>
      <SectionBoundary>
        <ServiceScrollSection
          title={t.home.eyeCareTitle}
          learnMoreLabel={t.common.learnMore}
          items={services.slice(0, 6).map((service, index) => {
            const copy = t.servicesText[service.slug];
            return {
              slug: service.slug,
              name: copy?.name ?? service.name,
              description: copy?.description ?? service.description,
              imageSrc: SERVICE_SCROLL_IMAGES[index % SERVICE_SCROLL_IMAGES.length] ?? service.image,
            };
          })}
        />
      </SectionBoundary>
      <Journey soft />
      <section className="image-callout">
        <ParallaxBackground src={background.url} alt="" strength={44} />
        <div className="reference-tint" />
        <div className="container">
          <Reveal variant="clip-up">
            <SectionHeader
              title={
                <>
                  {t.home.callout1}
                  <br />
                  {t.home.callout2}
                </>
              }
              className="mb-0"
            />
          </Reveal>
          <Reveal variant="fade-up" delay={100}>
            <p>{t.home.calloutSub}</p>
            <Link className="reference-cta" to="/appointment?service=help">
              {t.nav.appointment} <EyeArrow direction="right" />
            </Link>
          </Reveal>
        </div>
        <div className="stripe-transition" />
      </section>
      <SectionBoundary>
        <section className="section">
          <div className="container">
            <Reveal variant="clip-up">
              <SectionHeader title={t.home.meetSpecialists} />
            </Reveal>
            <SpecialistGrid />
            <Link className="text-link mt-10" to="/specialists">
              {t.home.meetTeam} <EyeArrow direction="right" />
            </Link>
          </div>
        </section>
      </SectionBoundary>
      <section className="section soft-section faq-section">
        <div className="container">
          <Reveal variant="clip-up">
            <SectionHeader title={`${t.home.faqTitle1} ${t.home.faqTitle2}`} />
          </Reveal>
          <Reveal variant="fade-up" delay={100}>
            <FAQList
              action={
                <Link className="text-link" to="/faq">
                  {t.home.allFaqs} <EyeArrow direction="right" />
                </Link>
              }
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
