import logo from "@/assets/logo.webp.asset.json";
import hero from "@/assets/hero.webp.asset.json";
import examination from "@/assets/examination.webp.asset.json";
import retina from "@/assets/retina.webp.asset.json";
import children from "@/assets/children.webp.asset.json";
import consultation from "@/assets/consultation.webp.asset.json";
import optical from "@/assets/optical.webp.asset.json";
import destaw from "@/assets/destaw.webp.asset.json";
import guteta from "@/assets/guteta.webp.asset.json";
import dagmawi from "@/assets/dagmawi.webp.asset.json";
import tigist from "@/assets/tigist.webp.asset.json";
export const images = {
  logo: logo.url,
  hero: hero.url,
  examination: examination.url,
  retina: retina.url,
  children: children.url,
  consultation: consultation.url,
  optical: optical.url,
};
export const clinic = {
  name: "Orbit Eye Center",
  address: "Shola Megenagna, Addis Ababa, Ethiopia",
  email: "info@orbiteyecenter.com",
  phone: "",
};
export const specialists = [
  {
    slug: "destaw-mullie",
    name: "Dr. Destaw Mullie",
    title: "Vitreo Retinal Sub Specialist",
    description: "Retinal disease assessment and specialist retina care.",
    image: destaw.url,
    services: ["retina-care", "diagnostic-imaging"],
  },
  {
    slug: "guteta-g-michael",
    name: "Dr. Guteta G/Michael",
    title: "Glaucoma Sub Specialist",
    description: "Glaucoma diagnosis, treatment, and long-term monitoring of optic nerve health.",
    image: guteta.url,
    services: ["glaucoma-care"],
  },
  {
    slug: "dagmawi-abebe",
    name: "Dr. Dagmawi Abebe",
    title: "Pediatric & Neuro Ophthalmology Sub Specialist",
    description: "Children’s vision and eye conditions related to the nervous system.",
    image: dagmawi.url,
    services: ["pediatric-eye-care"],
  },
  {
    slug: "tigist-tesfaye",
    name: "Dr. Tigist Tesfaye",
    title: "General Ophthalmologist",
    description:
      "Comprehensive ophthalmic assessment and medical, diagnostic, and surgical eye care.",
    image: tigist.url,
    services: ["eye-examinations", "cataract-care", "prescription-glasses"],
  },
];
export const services = [
  {
    slug: "eye-examinations",
    name: "Eye examinations",
    description: "A clearer picture of your vision and overall eye health.",
    detail:
      "An eye examination assesses your vision, eye pressure, and eye health. The clinic’s published services include retinal assessment and visual clarity testing.",
    expect:
      "Discuss your symptoms and any previous eye care. Your clinician will explain the examinations and whether additional tests are recommended.",
    image: images.examination,
    category: "Everyday eye care",
  },
  {
    slug: "prescription-glasses",
    name: "Glasses & contact lenses",
    description: "Vision correction that fits your eyes and everyday life.",
    detail:
      "Orbit lists prescription glasses, contact lens fitting, and an in-house optical shop. Ask the clinic about available frames, lens options, and fitting appointments.",
    expect:
      "Your prescription and vision needs are reviewed. Ask about fit, care, and collection arrangements before placing an order.",
    image: images.optical,
    category: "Everyday eye care",
  },
  {
    slug: "cataract-care",
    name: "Cataract care",
    description: "Specialist assessment and guidance on your treatment options.",
    detail:
      "Orbit lists cataract evaluation and surgical treatment. The original website contains conflicting information about where surgery takes place; please confirm arrangements directly with the clinic.",
    expect:
      "Your clinician will assess your eyes and explain suitable next steps. Any procedure, location, cost, and follow-up should be confirmed with the clinic.",
    image: images.hero,
    category: "Specialist treatment",
  },
  {
    slug: "retina-care",
    name: "Retina care",
    description: "Focused care for the delicate structures at the back of your eye.",
    detail:
      "Specialist assessment of retinal conditions is listed at Orbit. Retinal imaging may be recommended as part of understanding your eye health.",
    expect:
      "Your specialist will review your symptoms and decide which examinations are appropriate, then discuss findings and next steps.",
    image: images.retina,
    category: "Specialist treatment",
  },
  {
    slug: "glaucoma-care",
    name: "Glaucoma care",
    description: "Assessment and ongoing support for your optic nerve health.",
    detail:
      "Orbit offers glaucoma screening, monitoring, and treatment planning with a glaucoma sub specialist.",
    expect:
      "Your clinician may assess eye pressure and optic nerve health. Follow-up recommendations depend on your individual findings.",
    image: images.examination,
    category: "Specialist treatment",
  },
  {
    slug: "pediatric-eye-care",
    name: "Children’s eye care",
    description: "Thoughtful, child-focused care for growing eyes.",
    detail:
      "Orbit lists pediatric ophthalmology, including assessment of children’s vision and developmental eye conditions, with a pediatric and neuro ophthalmology sub specialist.",
    expect:
      "Tell the clinician about any concerns with your child’s vision. Bring previous eye records and current glasses, if available.",
    image: images.children,
    category: "Specialist treatment",
  },
  {
    slug: "cornea-care",
    name: "Cornea & external eye care",
    description: "Assessment of conditions affecting the eye’s surface.",
    detail:
      "The clinic lists diagnosis and treatment of corneal disorders and external eye disease.",
    expect:
      "Your clinician will review symptoms and examine the surface of your eyes before discussing care options.",
    image: images.optical,
    category: "Specialist treatment",
  },
  {
    slug: "oculoplasty",
    name: "Oculoplasty",
    description: "Specialist assessment of the eyelids and structures around the eye.",
    detail:
      "Orbit lists eyelid and orbital care, including reconstructive and cosmetic oculoplastic procedures. Confirm the availability of a specific procedure with the clinic.",
    expect:
      "Your consultation will focus on your concerns and the appropriate assessment. Any procedure requires an individual clinical recommendation.",
    image: images.consultation,
    category: "Specialist treatment",
  },
  {
    slug: "diagnostic-imaging",
    name: "Diagnostic imaging",
    description: "Detailed imaging to support an informed diagnosis.",
    detail:
      "Orbit’s published services include OCT, fundus photography, and retinal scans. Your clinician will recommend imaging when appropriate.",
    expect:
      "The team will explain the purpose of a recommended test and how it contributes to your assessment.",
    image: images.retina,
    category: "Diagnostics",
  },
  {
    slug: "laser-procedures",
    name: "Lasers & minor procedures",
    description: "Individual assessment for appropriate ophthalmic procedures.",
    detail:
      "Laser treatments and minor ophthalmic procedures are listed by the clinic. Confirm the specific procedure and current availability directly.",
    expect:
      "A clinician must first assess whether a procedure is appropriate. Ask about preparation, location, costs, and follow-up.",
    image: images.consultation,
    category: "Specialist treatment",
  },
];
export const faqs = [
  [
    "How can I request an appointment?",
    "Visit the appointment page to choose the care you need. Online requests are not yet connected to the clinic, so please contact the clinic directly to confirm a visit.",
  ],
  [
    "What should I bring to my visit?",
    "Bring your current glasses or contact lenses, a list of medications, and any previous eye examination records. Ask the clinic whether any additional documents are needed.",
  ],
  [
    "Do you offer children’s eye care?",
    "Yes. The clinic lists pediatric ophthalmology and a pediatric and neuro ophthalmology sub specialist.",
  ],
  [
    "Where is Orbit Eye Center?",
    "The clinic’s published location is Shola Megenagna, Addis Ababa, Ethiopia. Confirm the exact building and directions with the clinic before travelling.",
  ],
  [
    "Is my preferred date a confirmed appointment?",
    "No. A preferred date is a request only. Your visit must be confirmed by the clinic. All appointment dates refer to Addis Ababa time.",
  ],
];
export function safeWords(value: unknown): string[] {
  return typeof value === "string" ? value.trim().split(/\s+/).filter(Boolean) : [];
}
export function safeInitials(value: unknown): string {
  return safeWords(value)
    .map((word) => word.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
export type AppointmentInput = {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
};
export function validateAppointment(input: AppointmentInput) {
  const errors: Partial<Record<keyof AppointmentInput, string>> = {};
  if (!input.name.trim()) errors.name = "Please enter your name.";
  if (!/^\+?[\d\s()-]{7,20}$/.test(input.phone) || input.phone.replace(/\D/g, "").length < 7)
    errors.phone = "Please enter a valid phone number.";
  if (input.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email))
    errors.email = "Please enter a valid email address.";
  if (input.service !== "help" && !services.some((service) => service.slug === input.service))
    errors.service = "Please choose a service.";
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(input.date) ||
    Number.isNaN(Date.parse(input.date + "T12:00:00+03:00"))
  )
    errors.date = "Please choose your preferred date.";
  return errors;
}
export function pageHead(title: string, description: string, image?: string) {
  return {
    meta: [
      { title: `${title}${title.includes("Addis Ababa") ? "" : " in Addis Ababa"} | Orbit Eye Center` },
      { name: "description", content: description },
      { property: "og:title", content: `${title}${title.includes("Addis Ababa") ? "" : " in Addis Ababa"} | Orbit Eye Center` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
      ...(image?.startsWith("https://") ? [
        { property: "og:image", content: image },
        { name: "twitter:image", content: image },
      ] : []),
    ],
  };
}
