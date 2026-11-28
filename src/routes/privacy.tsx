import { createFileRoute } from "@tanstack/react-router";
import { pageHead, images } from "@/lib/orbit";
import { PageIntro } from "@/components/orbit/site";
import { useI18n } from "@/lib/i18n";
export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead(
      "Privacy information",
      "How the Orbit website currently handles appointment form information and external links.",
      images.optical,
    ),
  component: Privacy,
});
function Privacy() {
  const { t } = useI18n();
  return (
    <>
      <PageIntro
        eyebrow={t.pages.privacy.eyebrow}
        variant="compact"
        image={images.optical}
        title={t.pages.privacy.title}
        description={t.pages.privacy.description}
      />
      <section className="section">
        <div className="container max-w-3xl">
          <h2>Appointment details</h2>
          <p className="mt-5 mb-8">
            The appointment form keeps entered values only in the current page’s memory. With no
            connected booking service, this website does not send or save those values. They are not
            placed in browser storage or page addresses.
          </p>
          <h2>Contact and external links</h2>
          <p className="mt-5 mb-8">
            Email opens your chosen email application. Google Maps is an external service with its
            own privacy practices. Please avoid sending detailed medical information by ordinary
            email.
          </p>
          <h2>Before online requests are enabled</h2>
          <p className="mt-5">
            The clinic must approve its privacy policy, the recipient of requests, retention
            arrangements, and how patients can make privacy enquiries.
          </p>
        </div>
      </section>
    </>
  );
}
