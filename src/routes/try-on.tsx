import { createFileRoute } from "@tanstack/react-router";
import { Camera, Lightbulb, ScanFace } from "lucide-react";
import { VirtualTryOn } from "@/components/orbit/virtual-try-on";
import { ScrollHero } from "@/components/orbit/scroll-hero";
import { Reveal } from "@/components/orbit/motion";
import { images, pageHead } from "@/lib/orbit";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/try-on")({
  head: () =>
    pageHead(
      "Virtual glasses try-on in Addis Ababa",
      "Compare rectangle, round, cat-eye and aviator glasses shapes with Orbit Eye Center’s private, on-device AI camera try-on. No camera video is uploaded.",
      images.optical,
    ),
  component: TryOnPage,
});

const tipIcons = [Lightbulb, Camera, ScanFace];

const HERO_IMAGES = [
  {
    src: "https://images.pexels.com/photos/30438344/pexels-photo-30438344.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Optical lens close-up",
  },
  {
    src: "https://images.pexels.com/photos/5996600/pexels-photo-5996600.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Trying on prescription spectacles",
  },
  {
    src: "https://images.pexels.com/photos/5996698/pexels-photo-5996698.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Prescription glasses fitting",
  },
  {
    src: images.optical,
    alt: "Eyeglasses from Orbit’s optical service",
  },
  {
    src: "https://images.pexels.com/photos/5752315/pexels-photo-5752315.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Optical frames display",
  },
  {
    src: "https://images.pexels.com/photos/5996704/pexels-photo-5996704.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Vision check for prescription lenses",
  },
  {
    src: "https://images.pexels.com/photos/5752263/pexels-photo-5752263.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Eyewear consultation",
  },
];

function TryOnPage() {
  const { t } = useI18n();
  return (
    <>
      <ScrollHero title={t.tryOn.title} images={HERO_IMAGES} variant={2} />
      <section className="try-on-section">
        <div className="container">
          <VirtualTryOn />
          <div className="try-on-tips">
            <Reveal variant="clip-up">
              <div className="faq-category-label mb-8">
                <span className="faq-bracket" aria-hidden="true">
                  [-]
                </span>
                <span>{t.tryOn.tipsTitle}</span>
              </div>
            </Reveal>
            <div className="try-on-tips-grid">
              {t.tryOn.tips.map((tip, index) => {
                const Icon = tipIcons[index] ?? Camera;
                return (
                  <Reveal key={tip} variant="fade-up" delay={index * 80} className="try-on-tip">
                    <span>[{String(index + 1).padStart(2, "0")}]</span>
                    <Icon aria-hidden="true" />
                    <p>{tip}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
