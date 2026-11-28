import { createFileRoute } from "@tanstack/react-router";
import { pageHead, images, specialists } from "@/lib/orbit";
import { SpecialistGrid } from "@/components/orbit/site";
import { ScrollHero } from "@/components/orbit/scroll-hero";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/specialists/")({
  head: () =>
    pageHead(
      "Our specialists",
      "Meet Orbit Eye Center’s specialists in retina, glaucoma, pediatric and neuro ophthalmology, and general ophthalmology in Shola Megenagna, Addis Ababa.",
      images.consultation,
    ),
  component: Specialists,
});

const HERO_IMAGES = [
  {
    src: "https://images.pexels.com/photos/5996704/pexels-photo-5996704.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Specialist eye examination",
  },
  {
    src: specialists[1]!.image,
    alt: specialists[1]!.name,
    objectPosition: "center 20%",
  },
  {
    src: specialists[0]!.image,
    alt: specialists[0]!.name,
    objectPosition: "center 20%",
  },
  {
    src: specialists[3]!.image,
    alt: specialists[3]!.name,
    objectPosition: "center 20%",
  },
  {
    src: specialists[2]!.image,
    alt: specialists[2]!.name,
    objectPosition: "center 20%",
  },
  {
    src: images.consultation,
    alt: "Doctor-patient eye care consultation",
  },
  {
    src: "https://images.pexels.com/photos/5752265/pexels-photo-5752265.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Ophthalmic specialist team",
  },
];

function Specialists() {
  const { t } = useI18n();
  return (
    <>
      <ScrollHero title={t.pages.specialists.title} images={HERO_IMAGES} variant={3} />
      <section className="section">
        <div className="container">
          <SpecialistGrid />
        </div>
      </section>
    </>
  );
}
