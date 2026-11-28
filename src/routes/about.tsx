import { createFileRoute } from "@tanstack/react-router";
import { pageHead, images } from "@/lib/orbit";
import { WhyOrbit, SpecialistGrid, Journey } from "@/components/orbit/site";
import { ScrollHero } from "@/components/orbit/scroll-hero";
import { EyeExplorer3D } from "@/components/orbit/eye-explorer";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Orbit",
      "Meet the people and approach behind Orbit Eye Center’s specialist eye care in Addis Ababa.",
      images.consultation,
    ),
  component: About,
});

const HERO_IMAGES = [
  {
    src: images.consultation,
    alt: "Eye consultation at Orbit Eye Center",
  },
  {
    src: "https://images.pexels.com/photos/5997992/pexels-photo-5997992.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Patient receiving specialist eye care",
  },
  {
    src: "https://images.pexels.com/photos/5752263/pexels-photo-5752263.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Eye clinic consultation",
  },
  {
    src: images.hero,
    alt: "Ophthalmologist examining a patient at Orbit Eye Center",
  },
  {
    src: "https://images.pexels.com/photos/5752265/pexels-photo-5752265.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Clinical eye care conversation",
  },
  {
    src: "https://images.pexels.com/photos/5965843/pexels-photo-5965843.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Eye care specialists collaborating",
  },
  {
    src: "https://images.pexels.com/photos/34093133/pexels-photo-34093133.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Focused vision care",
  },
];

function About() {
  const { t } = useI18n();
  return (
    <>
      <ScrollHero title={t.pages.about.title} images={HERO_IMAGES} variant={0} />
      <WhyOrbit />
      <EyeExplorer3D />
      <section className="section soft-section">
        <div className="container">
          <div className="eyebrow">{t.pages.about.teamEyebrow}</div>
          <h2 className="mb-10">{t.pages.about.teamTitle}</h2>
          <SpecialistGrid />
        </div>
      </section>
      <Journey />
    </>
  );
}
