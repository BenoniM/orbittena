import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { pageHead, images, clinic } from "@/lib/orbit";
import background from "@/assets/architectural-hero.webp.asset.json";
import { AppointmentButton } from "@/components/orbit/site";
import { ScrollHero } from "@/components/orbit/scroll-hero";
import { Reveal } from "@/components/orbit/motion";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Visit Orbit in Shola Megenagna, Addis Ababa",
      "Find Orbit Eye Center in Shola Megenagna, Addis Ababa, and contact the clinic about your visit.",
      images.optical,
    ),
  component: Contact,
});

const HERO_IMAGES = [
  {
    src: "https://images.pexels.com/photos/33857834/pexels-photo-33857834.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Orbit Eye Center welcoming environment",
  },
  {
    src: "https://images.pexels.com/photos/5996698/pexels-photo-5996698.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Eye care visit consultation",
  },
  {
    src: "https://images.pexels.com/photos/5752265/pexels-photo-5752265.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Patient care in Addis Ababa",
  },
  {
    src: background.url,
    alt: "Orbit Eye Center clinic architecture",
  },
  {
    src: images.consultation,
    alt: "Planning your eye care visit",
  },
  {
    src: "https://images.pexels.com/photos/6749740/pexels-photo-6749740.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Eye examination suite",
  },
  {
    src: "https://images.pexels.com/photos/5997992/pexels-photo-5997992.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Patient visit at Orbit",
  },
];

function Contact() {
  const { t } = useI18n();
  return (
    <>
      <ScrollHero title={t.pages.contact.title} images={HERO_IMAGES} variant={5} />
      <section className="section faq-section">
        <div className="container">
          <Reveal variant="clip-up" className="faq-header">
            <h2>{t.common.hereForHealth}</h2>
          </Reveal>
          <div className="faq-grid">
            <Reveal variant="fade-up" className="faq-meta">
              <div className="faq-category-label">
                <span className="faq-bracket" aria-hidden="true">
                  [-]
                </span>
                <span>{t.common.visitOrbit}</span>
              </div>
              <div className="faq-list contact-rows">
                <div className="approach-row">
                  <span>{clinic.address}</span>
                  <span className="faq-toggle" aria-hidden="true">
                    [01]
                  </span>
                </div>
                <div className="approach-row">
                  <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
                  <span className="faq-toggle" aria-hidden="true">
                    [02]
                  </span>
                </div>
                {clinic.phone && (
                  <div className="approach-row">
                    <a href={`tel:${clinic.phone}`}>{clinic.phone}</a>
                    <span className="faq-toggle" aria-hidden="true">
                      [03]
                    </span>
                  </div>
                )}
              </div>
              <p className="approach-lead">{t.common.confirmDirections}</p>
              <a
                className="text-link"
                href="https://www.google.com/maps/search/?api=1&query=Orbit+Eye+Center+Shola+Megenagna+Addis+Ababa"
                target="_blank"
                rel="noreferrer"
              >
                {t.common.googleMaps} <ArrowUpRight />
              </a>
            </Reveal>
            <Reveal variant="fade-up" delay={100} className="contact-plan-col">
              <div className="faq-category-label">
                <span className="faq-bracket" aria-hidden="true">
                  [+]
                </span>
                <span>{t.pages.contact.planTitle}</span>
              </div>
              <h3 className="contact-plan-title">{t.pages.contact.planTitle}</h3>
              <p className="approach-lead">{t.pages.contact.planText}</p>
              <div>
                <AppointmentButton large />
              </div>
              <div className="notice">{t.pages.contact.notice}</div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
