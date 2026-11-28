import { createFileRoute } from "@tanstack/react-router";
import { pageHead, images, services } from "@/lib/orbit";
import { ScrollHero } from "@/components/orbit/scroll-hero";
import { Reveal, ServiceScrollSection } from "@/components/orbit/motion";
import { TryOnPromo } from "@/components/orbit/try-on-promo";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/services/")({
  head: () =>
    pageHead(
      "Eye care services in Addis Ababa",
      "Explore eye examinations, prescription glasses, cataract, retina, glaucoma, children’s eye care and diagnostic imaging at Orbit Eye Center in Shola Megenagna, Addis Ababa.",
      images.examination,
    ),
  component: Services,
});

const HERO_IMAGES = [
  {
    src: images.children,
    alt: "Children’s eye care examination",
  },
  {
    src: "https://images.pexels.com/photos/12257633/pexels-photo-12257633.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Retinal scan and diagnostic imaging",
  },
  {
    src: "https://images.pexels.com/photos/6749740/pexels-photo-6749740.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Eye examination in progress",
  },
  {
    src: images.examination,
    alt: "Comprehensive clinical eye examination",
  },
  {
    src: "https://images.pexels.com/photos/5201882/pexels-photo-5201882.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Slit lamp eye examination",
  },
  {
    src: "https://images.pexels.com/photos/5752260/pexels-photo-5752260.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Ophthalmic diagnostic equipment",
  },
  {
    src: images.retina,
    alt: "Retinal care and diagnostic assessment",
  },
];

const SERVICE_SCROLL_IMAGES = [
  "https://images.pexels.com/photos/12257633/pexels-photo-12257633.jpeg",
  "https://images.pexels.com/photos/6749740/pexels-photo-6749740.jpeg",
  "https://images.pexels.com/photos/5201882/pexels-photo-5201882.jpeg",
  "https://images.pexels.com/photos/5752260/pexels-photo-5752260.jpeg",
  "https://images.pexels.com/photos/5996698/pexels-photo-5996698.jpeg",
  "https://images.pexels.com/photos/5996600/pexels-photo-5996600.jpeg",
  images.optical,
  images.consultation,
  images.retina,
  images.examination,
];

function Services() {
  const { t } = useI18n();
  return (
    <>
      <ScrollHero title={t.pages.services.title} images={HERO_IMAGES} variant={1} />
      <TryOnPromo />
      <section>
        <Reveal variant="rule">
          <div className="editorial-title">
            <Reveal variant="clip-up">
              <h2>{t.home.eyeCareTitle}</h2>
            </Reveal>
            <div className="eyebrow">{t.home.ourServices}</div>
          </div>
        </Reveal>
        <ServiceScrollSection
          learnMoreLabel={t.common.learnMore}
          items={services.map((service, index) => {
            const copy = t.servicesText[service.slug];
            return {
              slug: service.slug,
              name: copy?.name ?? service.name,
              description: copy?.description ?? service.description,
              imageSrc: SERVICE_SCROLL_IMAGES[index % SERVICE_SCROLL_IMAGES.length] ?? service.image,
            };
          })}
        />
        <div className="container py-10">
          <p className="notice">{t.pages.services.notice}</p>
        </div>
      </section>
    </>
  );
}
