import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { pageHead, services, specialists } from "@/lib/orbit";
import { PageIntro, AppointmentButton } from "@/components/orbit/site";
import { Reveal } from "@/components/orbit/motion";
import { EyeCareIllustration, getServiceIllustration } from "@/components/orbit/illustrations";
import { TryOnPromo } from "@/components/orbit/try-on-promo";
import { useI18n } from "@/lib/i18n";
import { ArrowUpRight } from "lucide-react";
export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((item) => item.slug === params.slug);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.name ?? "Service unavailable",
      loaderData ? `${loaderData.description} Explore ${loaderData.name.toLowerCase()} at Orbit Eye Center in Shola Megenagna, Addis Ababa. Contact the clinic to plan an assessment.` : "Explore eye care at Orbit Eye Center in Addis Ababa.",
      loaderData?.image,
    ),
  component: ServiceDetail,
});
function ServiceDetail() {
  const service = Route.useLoaderData();
  const { t } = useI18n();
  const localized = t.servicesText[service.slug];
  const serviceName = localized?.name ?? service.name;
  const serviceDesc = localized?.description ?? service.description;
  const team = specialists.filter((person) => person.services.includes(service.slug));
  return (
    <>
      <PageIntro
        variant="editorial"
        eyebrow={t.pages.services.eyebrow}
        title={serviceName}
        description={serviceDesc}
        image={service.image}
        imageAlt={`${serviceName} imagery from Orbit’s original website`}
      />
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
            <AppointmentButton service={service.slug} large />
          </Reveal>
          <div>
            <Reveal variant="curtain">
              <img
                className="detail-image"
                src={service.image}
                alt={`${serviceName} image from Orbit’s original website`}
                width="800"
                height="650"
              />
            </Reveal>
            <Reveal variant="fade-up" delay={70} className="mt-6">
              <EyeCareIllustration kind={getServiceIllustration(service.slug)} caption={serviceName} />
            </Reveal>
            {team.length > 0 && (
              <Reveal variant="fade-up" delay={100} className="mt-8">
                <div className="eyebrow">Relevant specialists</div>
                {team.map((person) => (
                  <Link
                    key={person.slug}
                    className="text-link flex"
                    to="/specialists/$slug"
                    params={{ slug: person.slug }}
                  >
                    {person.name}
                    <ArrowUpRight />
                  </Link>
                ))}
              </Reveal>
            )}
            <div className="notice mt-8">
              Your preferred appointment date requires confirmation. Discuss preparation and fees
              with the clinic before your visit.
            </div>
          </div>
        </div>
      </section>
      {service.slug === "prescription-glasses" ? <TryOnPromo /> : null}
      <section className="section soft-section">
        <div className="container">
          <Reveal variant="clip-up">
            <div className="eyebrow">{t.common.exploreOptions}</div>
            <h2>{t.common.relatedCare}</h2>
          </Reveal>
          <div className="service-list mt-8">
            {services
              .filter((item) => item.slug !== service.slug && item.category === service.category)
              .slice(0, 4)
              .map((item, index) => (
                <Reveal key={item.slug} variant="fade-up" delay={index * 75} className="flex">
                  <Link
                    className="service-item w-full"
                    to="/services/$slug"
                    params={{ slug: item.slug }}
                  >
                    <span className="service-index">{String(index + 1).padStart(2, "0")}</span>
                    <h3>{t.servicesText[item.slug]?.name ?? item.name}</h3>
                    <p>{t.servicesText[item.slug]?.description ?? item.description}</p>
                    <span className="service-bottom">
                      {t.common.learnMore} <ArrowUpRight />
                    </span>
                  </Link>
                </Reveal>
              ))}
          </div>
          <Link className="text-link mt-5" to="/services">
            {t.common.allServices} <ArrowUpRight />
          </Link>
        </div>
      </section>
    </>
  );
}
