import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { pageHead, specialists, services } from "@/lib/orbit";
import { PageIntro, AppointmentButton } from "@/components/orbit/site";
import { Reveal } from "@/components/orbit/motion";
import { ArrowUpRight } from "lucide-react";
export const Route = createFileRoute("/specialists/$slug")({
  loader: ({ params }) => {
    const person = specialists.find((item) => item.slug === params.slug);
    if (!person) throw notFound();
    return person;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.name ?? "Specialist unavailable",
      loaderData ? `${loaderData.name}, ${loaderData.title}, at Orbit Eye Center in Shola Megenagna, Addis Ababa. Contact the clinic to confirm consultation availability.` : "Meet Orbit Eye Center’s specialists in Addis Ababa.",
      loaderData?.image,
    ),
  component: Profile,
});
function Profile() {
  const person = Route.useLoaderData();
  return (
    <>
      <PageIntro eyebrow="Our specialists" title={person.name} description={person.title} image={person.image} imageAlt={person.name} portrait />
      <section className="section">
        <div className="container detail-layout">
          <Reveal variant="fade-up">
            <h2>Area of care</h2>
            <p>{person.description}</p>
            <p>
              This profile reflects the name, portrait, and specialty published on Orbit’s original
              website. Contact the clinic to confirm consultation availability.
            </p>
            <h2>Related services</h2>
            {services
              .filter((item) => person.services.includes(item.slug))
              .map((item) => (
                <Link
                  className="text-link flex mb-4"
                  key={item.slug}
                  to="/services/$slug"
                  params={{ slug: item.slug }}
                >
                  {item.name}
                  <ArrowUpRight />
                </Link>
              ))}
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
