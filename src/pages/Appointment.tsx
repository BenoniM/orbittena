import { useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { format, parseISO, startOfToday } from "date-fns";
import {
  images,
  services,
  clinic,
  validateAppointment,
  type AppointmentInput,
} from "@/lib/orbit";
import { ContactDetails, SectionHeader } from "@/components/orbit/site";
import { ScrollHero } from "@/components/orbit/scroll-hero";
import { Reveal } from "@/components/orbit/motion";
import { useI18n } from "@/lib/i18n";
import { usePageHead } from "@/lib/usePageHead";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarDays, ShieldCheck } from "lucide-react";
import { EyeArrow } from "@/components/orbit/eye-arrow";

const HERO_IMAGES = [
  {
    src: "https://images.pexels.com/photos/5996698/pexels-photo-5996698.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Planning an eye examination",
  },
  {
    src: "https://images.pexels.com/photos/5752263/pexels-photo-5752263.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Patient eye care consultation",
  },
  {
    src: images.examination,
    alt: "Eye examination at Orbit Eye Center",
  },
  {
    src: images.consultation,
    alt: "Specialist consultation at Orbit Eye Center",
  },
  {
    src: "https://images.pexels.com/photos/5997992/pexels-photo-5997992.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Patient appointment at the clinic",
  },
  {
    src: images.children,
    alt: "Children's eye care visit",
  },
  {
    src: "https://images.pexels.com/photos/5201882/pexels-photo-5201882.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Ophthalmic diagnostic check",
  },
];

export default function Appointment() {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get("service") ?? "help";
  const { t } = useI18n();
  usePageHead(
    "Request an appointment",
    "Plan your eye-care visit to Orbit Eye Center. Appointment dates require clinic confirmation.",
  );
  const [values, setValues] = useState<AppointmentInput>({
    name: "",
    phone: "",
    email: "",
    service: services.some((item) => item.slug === serviceParam) ? serviceParam : "help",
    date: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof AppointmentInput, string>>>({});
  const [checked, setChecked] = useState(false);
  const [dateOpen, setDateOpen] = useState(false);
  const noticeRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const selectedDate = values.date ? parseISO(values.date) : undefined;
  const today = startOfToday();
  const change = (key: keyof AppointmentInput, value: string) => {
    setValues((previous) => ({ ...previous, [key]: value }));
    setChecked(false);
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next = validateAppointment(values);
    setErrors(next);
    if (Object.keys(next).length) {
      const key = Object.keys(next)[0];
      if (key) formRef.current?.querySelector<HTMLInputElement>(`[name="${key}"]`)?.focus();
      return;
    }
    setChecked(true);
    requestAnimationFrame(() => noticeRef.current?.focus());
  };
  return (
    <>
      <ScrollHero title={t.pages.appointment.title} images={HERO_IMAGES} variant={6} />
      <section className="section">
        <div className="container">
          <SectionHeader
            title={t.pages.appointment.title}
            description={t.pages.appointment.description}
          />
          <div className="detail-layout">
            <Reveal variant="fade-up">
              <div className="notice mb-8">{t.pages.appointment.notice}</div>
            <form onSubmit={submit} noValidate ref={formRef}>
              <div className="form-grid">
                <div className="form-field form-full">
                  <label htmlFor="name">
                    {t.pages.appointment.name} <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => change("name", e.target.value)}
                    required
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <span className="form-error" id="name-error">
                      {errors.name}
                    </span>
                  )}
                </div>
                <div className="form-field">
                  <label htmlFor="phone">{t.pages.appointment.phone} *</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => change("phone", e.target.value)}
                    required
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                  />
                  {errors.phone && (
                    <span className="form-error" id="phone-error">
                      {errors.phone}
                    </span>
                  )}
                </div>
                <div className="form-field">
                  <label htmlFor="email">{t.pages.appointment.email}</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => change("email", e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <span className="form-error" id="email-error">
                      {errors.email}
                    </span>
                  )}
                </div>
                <div className="form-field">
                  <label htmlFor="service">{t.pages.appointment.service} *</label>
                  <select
                    id="service"
                    name="service"
                    value={values.service}
                    onChange={(e) => change("service", e.target.value)}
                    aria-invalid={!!errors.service}
                    aria-describedby={errors.service ? "service-error" : undefined}
                  >
                    <option value="help">{t.pages.appointment.helpChoose}</option>
                    {services.map((item) => (
                      <option key={item.slug} value={item.slug}>
                        {t.servicesText[item.slug]?.name ?? item.name}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <span className="form-error" id="service-error">
                      {errors.service}
                    </span>
                  )}
                </div>
                <div className="form-field">
                  <label htmlFor="date">{t.pages.appointment.date} *</label>
                  <Popover open={dateOpen} onOpenChange={setDateOpen}>
                    <PopoverTrigger asChild>
                      <button
                        id="date"
                        name="date"
                        type="button"
                        className="date-picker-trigger"
                        data-empty={!selectedDate}
                        aria-invalid={!!errors.date}
                        aria-describedby="date-help date-error"
                      >
                        <span>
                          {selectedDate ? format(selectedDate, "EEE, MMM d, yyyy") : "Select a date"}
                        </span>
                        <CalendarDays aria-hidden="true" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent align="start" sideOffset={6} className="orbit-calendar-popover">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={(day) => {
                          if (!day) return;
                          change("date", format(day, "yyyy-MM-dd"));
                          setDateOpen(false);
                        }}
                        disabled={{ before: today }}
                        className="orbit-calendar"
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <span id="date-help" className="text-xs font-normal text-muted-foreground">
                    {t.pages.appointment.dateHelp}
                  </span>
                  {errors.date && (
                    <span className="form-error" id="date-error">
                      {errors.date}
                    </span>
                  )}
                </div>
              </div>
              <p className="text-sm mt-7 mb-6 flex gap-3">
                <ShieldCheck className="shrink-0 w-5" />
                {t.pages.appointment.privacyNote}
              </p>
              <Button type="submit" variant="orbit" size="lg">
                {t.pages.appointment.submit} <EyeArrow direction="up-right" />
              </Button>
              {checked && (
                <div ref={noticeRef} tabIndex={-1} role="status" className="notice mt-6">
                  <strong>{t.pages.appointment.readyTitle}</strong>
                  <p>{t.pages.appointment.readyBody}</p>
                  <a className="text-link" href={`mailto:${clinic.email}`}>
                    {t.pages.appointment.emailClinic} <EyeArrow direction="up-right" />
                  </a>
                </div>
              )}
            </form>
          </Reveal>
            <Reveal variant="fade-up" delay={120}>
              <ContactDetails />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
