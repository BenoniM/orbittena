import { Link, useParams, Navigate } from "react-router-dom";
import { specialists, services } from "@/lib/orbit";
import { PageIntro, AppointmentButton } from "@/components/orbit/site";
import { Reveal } from "@/components/orbit/motion";
import { EyeArrow } from "@/components/orbit/eye-arrow";
import { usePageHead } from "@/lib/usePageHead";

export default function SpecialistProfile() {
  const { slug } = useParams<{ slug: string }>();
  const person = specialists.find((item) => item.slug === slug);

  usePageHead(
    person?.name ?? "Specialist unavailable",
    person
      ? `${person.name}, ${person.title}, at Orbit Eye Center in Shola Megenagna, Addis Ababa. Contact the clinic to confirm consultation availability.`
      : "Meet Orbit Eye Center's specialists in Addis Ababa.",
  );

  if (!person) return <Navigate to="/specialists" replace />;

  return (
    <>
      <PageIntro eyebrow="Our specialists" title={person.name} description={person.title} image={person.image} imageAlt={person.name} portrait />
      <section className="section">
        <div className="container detail-layout">
          <Reveal variant="fade-up">
            <h2>Area of care</h2>
            <p>{person.description}</p>
            <p>
              This profile reflects the name, portrait, and specialty published on Orbit's original
              website. Contact the clinic to confirm consultation availability.
            </p>
            <h2>Related services</h2>
            <div className="flex flex-col items-start gap-2 mt-2">
              {services
                .filter((item) => person.services.includes(item.slug))
                .map((item) => (
                  <Link
                    className="text-link flex"
                    key={item.slug}
                    to={`/services/${item.slug}`}
                  >
                    {item.name}
                    <EyeArrow direction="up-right" />
                  </Link>
                ))}
            </div>
            <div className="mt-8">
              <AppointmentButton service={person.services[0] ?? "help"} large />
            </div>
          </Reveal>
          <Reveal variant="curtain">
            <img
              className="detail-image profile-image"
              src={person.image}
              alt={person.name}
              width="800"
              height="1000"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
