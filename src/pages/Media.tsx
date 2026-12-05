import { useState } from "react";
import { images } from "@/lib/orbit";
import { ScrollHero } from "@/components/orbit/scroll-hero";
import { SectionHeader } from "@/components/orbit/site";
import { Reveal } from "@/components/orbit/motion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useI18n } from "@/lib/i18n";
import { usePageHead } from "@/lib/usePageHead";

const gallery = [
  { title: "Eye examinations", image: images.examination },
  { title: "A focus on retinal health", image: images.retina },
  { title: "Children's eye care", image: images.children },
  { title: "A conversation about care", image: images.consultation },
  { title: "Vision and eyewear", image: images.optical },
  { title: "Looking closer", image: images.hero },
];

const HERO_IMAGES = [
  { src: images.hero, alt: "Looking closer at eye care" },
  { src: images.examination, alt: "Eye examinations at Orbit" },
  { src: images.children, alt: "Children's eye care" },
  { src: images.retina, alt: "A focus on retinal health" },
  { src: images.optical, alt: "Vision and eyewear" },
  { src: images.consultation, alt: "A conversation about care" },
  {
    src: "https://images.pexels.com/photos/5201882/pexels-photo-5201882.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Diagnostic eye imaging",
  },
];

export default function Media() {
  const [selected, setSelected] = useState<(typeof gallery)[number] | null>(null);
  const { t } = useI18n();
  usePageHead(
    "Orbit gallery",
    "Explore eye-care imagery preserved from Orbit Eye Center's original website.",
  );
  return (
    <>
      <ScrollHero title={t.pages.media.title} images={HERO_IMAGES} variant={4} />
      <section className="section media-editorial-section">
        <div className="container">
          <SectionHeader
            title={t.pages.media.title}
            description={t.pages.media.description}
          />
          <div className="gallery-grid media-editorial-grid">
            {gallery.map((item, index) => (
              <Reveal key={item.title} variant="curtain" delay={(index % 3) * 85}>
                <article className={`media-editorial-card media-editorial-card--${index}`}>
                  <Button
                    variant="ghost"
                    className="gallery-frame h-auto w-full p-0 rounded-none block"
                    onClick={() => setSelected(item)}
                    aria-label={`View ${item.title} image`}
                  >
                    <img src={item.image} alt={item.title} width="800" height="500" loading="lazy" />
                  </Button>
                  <h3>{item.title}</h3>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="max-w-4xl">
          <DialogTitle>{selected?.title ?? "Orbit gallery"}</DialogTitle>
          <DialogDescription>Image preserved from Orbit's original website.</DialogDescription>
          {selected && (
            <img
              src={selected.image}
              alt={selected.title}
              className="w-full"
              width="1200"
              height="800"
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
