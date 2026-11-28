import { createFileRoute } from "@tanstack/react-router";
import { pageHead, images } from "@/lib/orbit";
import { PageIntro, FAQList, AppointmentButton } from "@/components/orbit/site";
import { useI18n } from "@/lib/i18n";
export const Route = createFileRoute("/faq")({
  head: () =>
    pageHead(
      "Common questions",
      "Practical answers about appointments, children’s eye care, and visiting Orbit Eye Center in Addis Ababa.",
      images.children,
    ),
  component: FAQ,
});
function FAQ() {
  const { t } = useI18n();
  return (
    <>
      <PageIntro
        eyebrow={t.pages.faq.eyebrow}
        variant="compact"
        image={images.children}
        title={t.pages.faq.title}
        description={t.pages.faq.description}
      />
      <section className="section soft-section faq-section">
        <div className="container">
          <div className="faq-header">
            <h2>{t.footer.commonQuestions}</h2>
          </div>
          <FAQList
            category={t.home.beforeVisit}
            action={<AppointmentButton large />}
          />
        </div>
      </section>
    </>
  );
}
