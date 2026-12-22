import { Link, useParams, Navigate } from "react-router-dom";
import { services, specialists } from "@/lib/orbit";
import { AppointmentButton, SectionHeader } from "@/components/orbit/site";
import { Reveal } from "@/components/orbit/motion";
import { TryOnPromo } from "@/components/orbit/try-on-promo";
import { useI18n } from "@/lib/i18n";
import { usePageHead } from "@/lib/usePageHead";
import { EyeArrow } from "@/components/orbit/eye-arrow";

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((item) => item.slug === slug);
  const { t } = useI18n();

  usePageHead(
    service?.name ?? "Service unavailable",
    service
      ? `${service.description} Explore ${service.name.toLowerCase()} at Orbit Eye Center in Shola Megenagna, Addis Ababa. Contact the clinic to plan an assessment.`
      : "Explore eye care at Orbit Eye Center in Addis Ababa.",
  );

  if (!service) return <Navigate to="/services" replace />;

  const localized = t.servicesText[service.slug];
  const serviceName = localized?.name ?? service.name;
  const serviceDesc = localized?.description ?? service.description;
  const team = specialists.filter((person) => person.services.includes(service.slug));

  return (
    <>
      <section className="service-detail-hero">
        <div className="container">
          <Reveal variant="clip-up">
            <h1 className="service-detail-hero-title">{serviceName}</h1>
          </Reveal>
          <p className="service-detail-hero-desc mt-8">{serviceDesc}</p>
        </div>
      </section>
      <section className="section">
        <div className="container detail-layout">
          <Reveal variant="fade-up">
            <h2>What the service covers</h2>
            <p>{service.detail}</p>
            <h2>Who may benefit</h2>
            <p>
              If you have concerns about your vision or have been advised to seek this service,
              discuss an assessment with the clinic. A clinician must determine the care that is
              appropriate for you.
            </p>
            <h2>What to expect</h2>
            <p>{service.expect}</p>
            <div className="mt-4">
              <AppointmentButton service={service.slug} large />
            </div>
          </Reveal>
          <div>
            <Reveal variant="curtain">
              <img
                className="detail-image"
                src={service.image}
                alt={`${serviceName} image from Orbit's original website`}
                width="800"
                height="650"
              />
            </Reveal>
            {team.length > 0 && (
              <Reveal variant="fade-up" delay={100} className="detail-team-links">
                <h3 className="contact-plan-title mb-1">{t.nav.specialists}</h3>
                {team.map((person) => (
                  <Link
                    key={person.slug}
                    className="text-link flex"
                    to={`/specialists/${person.slug}`}
                  >
                    {person.name}
                    <EyeArrow direction="up-right" />
                  </Link>
                ))}
              </Reveal>
            )}
          </div>
        </div>
      </section>
      {service.slug === "prescription-glasses" ? <TryOnPromo /> : null}
      <section className={service.slug === "prescription-glasses" ? "section" : "section soft-section"}>
        <div className="container">
          <Reveal variant="clip-up">
            <SectionHeader title={t.common.relatedCare} />
          </Reveal>
          <div className="service-list">
            {services
              .filter((item) => item.slug !== service.slug && item.category === service.category)
              .slice(0, 4)
              .map((item, index) => (
                <Reveal key={item.slug} variant="fade-up" delay={index * 75} className="flex">
                  <Link
                    className="service-item w-full"
                    to={`/services/${item.slug}`}
                  >
                    <span className="service-index">{String(index + 1).padStart(2, "0")}</span>
                    <h3>{t.servicesText[item.slug]?.name ?? item.name}</h3>
                    <p>{t.servicesText[item.slug]?.description ?? item.description}</p>
                    <span className="service-bottom">
                      {t.common.learnMore} <EyeArrow direction="up-right" />
                    </span>
                  </Link>
                </Reveal>
              ))}
          </div>
          <Link className="text-link mt-8" to="/services">
            {t.common.allServices} <EyeArrow direction="up-right" />
          </Link>
        </div>
      </section>
    </>
  );
}
