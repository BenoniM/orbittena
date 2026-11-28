import original0 from "@/assets/hero.webp.asset.json";
import placeholder0 from "@/assets/responsive/hero-placeholder.webp.asset.json";
import image0_480 from "@/assets/responsive/hero-480.webp.asset.json";
import image0_768 from "@/assets/responsive/hero-768.webp.asset.json";
import image0_1200 from "@/assets/responsive/hero-1200.webp.asset.json";
import original1 from "@/assets/examination.webp.asset.json";
import placeholder1 from "@/assets/responsive/examination-placeholder.webp.asset.json";
import image1_480 from "@/assets/responsive/examination-480.webp.asset.json";
import image1_768 from "@/assets/responsive/examination-768.webp.asset.json";
import original2 from "@/assets/retina.webp.asset.json";
import placeholder2 from "@/assets/responsive/retina-placeholder.webp.asset.json";
import image2_480 from "@/assets/responsive/retina-480.webp.asset.json";
import image2_768 from "@/assets/responsive/retina-768.webp.asset.json";
import original3 from "@/assets/children.webp.asset.json";
import placeholder3 from "@/assets/responsive/children-placeholder.webp.asset.json";
import image3_480 from "@/assets/responsive/children-480.webp.asset.json";
import image3_768 from "@/assets/responsive/children-768.webp.asset.json";
import original4 from "@/assets/consultation.webp.asset.json";
import placeholder4 from "@/assets/responsive/consultation-placeholder.webp.asset.json";
import image4_480 from "@/assets/responsive/consultation-480.webp.asset.json";
import image4_768 from "@/assets/responsive/consultation-768.webp.asset.json";
import original5 from "@/assets/optical.webp.asset.json";
import placeholder5 from "@/assets/responsive/optical-placeholder.webp.asset.json";
import image5_480 from "@/assets/responsive/optical-480.webp.asset.json";
import image5_768 from "@/assets/responsive/optical-768.webp.asset.json";
import original6 from "@/assets/destaw.webp.asset.json";
import placeholder6 from "@/assets/responsive/destaw-placeholder.webp.asset.json";
import image6_480 from "@/assets/responsive/destaw-480.webp.asset.json";
import original7 from "@/assets/guteta.webp.asset.json";
import placeholder7 from "@/assets/responsive/guteta-placeholder.webp.asset.json";
import image7_480 from "@/assets/responsive/guteta-480.webp.asset.json";
import original8 from "@/assets/dagmawi.webp.asset.json";
import placeholder8 from "@/assets/responsive/dagmawi-placeholder.webp.asset.json";
import image8_480 from "@/assets/responsive/dagmawi-480.webp.asset.json";
import original9 from "@/assets/tigist.webp.asset.json";
import placeholder9 from "@/assets/responsive/tigist-placeholder.webp.asset.json";
import image9_480 from "@/assets/responsive/tigist-480.webp.asset.json";
import original10 from "@/assets/architectural-hero.webp.asset.json";
import placeholder10 from "@/assets/responsive/architectural-hero-placeholder.webp.asset.json";
import image10_480 from "@/assets/responsive/architectural-hero-480.webp.asset.json";
import image10_768 from "@/assets/responsive/architectural-hero-768.webp.asset.json";
import image10_1200 from "@/assets/responsive/architectural-hero-1200.webp.asset.json";

type HeroImageSource = { width: number; height: number; srcSet: string; placeholder: string };
const heroImages: Record<string, HeroImageSource> = {
  [original0.url]: { width: 1600, height: 916, srcSet: `${image0_480.url} 480w, ${image0_768.url} 768w, ${image0_1200.url} 1200w, ${original0.url} 1600w`, placeholder: placeholder0.url },
  [original1.url]: { width: 900, height: 515, srcSet: `${image1_480.url} 480w, ${image1_768.url} 768w, ${original1.url} 900w`, placeholder: placeholder1.url },
  [original2.url]: { width: 900, height: 504, srcSet: `${image2_480.url} 480w, ${image2_768.url} 768w, ${original2.url} 900w`, placeholder: placeholder2.url },
  [original3.url]: { width: 900, height: 504, srcSet: `${image3_480.url} 480w, ${image3_768.url} 768w, ${original3.url} 900w`, placeholder: placeholder3.url },
  [original4.url]: { width: 900, height: 515, srcSet: `${image4_480.url} 480w, ${image4_768.url} 768w, ${original4.url} 900w`, placeholder: placeholder4.url },
  [original5.url]: { width: 900, height: 504, srcSet: `${image5_480.url} 480w, ${image5_768.url} 768w, ${original5.url} 900w`, placeholder: placeholder5.url },
  [original6.url]: { width: 721, height: 900, srcSet: `${image6_480.url} 480w, ${original6.url} 721w`, placeholder: placeholder6.url },
  [original7.url]: { width: 721, height: 900, srcSet: `${image7_480.url} 480w, ${original7.url} 721w`, placeholder: placeholder7.url },
  [original8.url]: { width: 600, height: 900, srcSet: `${image8_480.url} 480w, ${original8.url} 600w`, placeholder: placeholder8.url },
  [original9.url]: { width: 720, height: 900, srcSet: `${image9_480.url} 480w, ${original9.url} 720w`, placeholder: placeholder9.url },
  [original10.url]: { width: 1440, height: 809, srcSet: `${image10_480.url} 480w, ${image10_768.url} 768w, ${image10_1200.url} 1200w, ${original10.url} 1440w`, placeholder: placeholder10.url },
};

export function getHeroImageSource(src: string) {
  return heroImages[src];
}
