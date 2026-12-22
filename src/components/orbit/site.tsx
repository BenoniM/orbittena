import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Menu,
  Eye,
  Plus,
  MapPin,
  Mail,
  ShieldCheck,
  ScanEye,
  Glasses,
  Focus,
  Baby,
  Check,
  HeartHandshake,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "@/components/ui/sheet";
import { clinic, images, services, specialists, faqs } from "@/lib/orbit";
import { Reveal, ParallaxBackground } from "@/components/orbit/motion";
import { HeroImage } from "@/components/orbit/hero-image";
import { LANGUAGES, useI18n } from "@/lib/i18n";
const nav = [
  { to: "/", key: "home", exact: true },
  { to: "/about", key: "about", exact: false },
  { to: "/services", key: "services", exact: false },
  { to: "/try-on", key: "tryOn", exact: false },
  { to: "/specialists", key: "specialists", exact: false },
  { to: "/media", key: "media", exact: false },
  { to: "/contact", key: "contact", exact: false },
] as const;
function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const current = LANGUAGES.find((item) => item.code === lang);
  const openMenu = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setMenuOpen(true);
  };
  const scheduleClose = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
    }
    closeTimer.current = window.setTimeout(() => {
      setMenuOpen(false);
      closeTimer.current = null;
    }, 120);
  };
  useEffect(() => {
    return () => {
      if (closeTimer.current !== null) {
        window.clearTimeout(closeTimer.current);
      }
    };
  }, []);
  if (compact) {
    return (
      <div className="language-hover-wrap" onMouseEnter={openMenu} onMouseLeave={scheduleClose}>
        <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen} modal={false}>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="language-trigger"
              aria-label={`${t.nav.language}: ${current?.native ?? lang}`}
            >
              <Globe aria-hidden="true" />
              <span>{current?.short ?? lang}</span>
              <ProcessArrow isOpen={menuOpen} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            sideOffset={0}
            className="language-menu"
            onMouseEnter={openMenu}
            onMouseLeave={scheduleClose}
          >
            <DropdownMenuRadioGroup
              value={lang}
              onValueChange={(value) => {
                const selected = LANGUAGES.find((item) => item.code === value);
                if (selected) setLang(selected.code);
                setMenuOpen(false);
              }}
            >
              {LANGUAGES.map((item) => (
                <DropdownMenuRadioItem key={item.code} value={item.code}>
                  {item.native}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  }
  return (
    <div
      className={`lang-switcher ${compact ? "is-compact" : ""}`}
      role="group"
      aria-label={t.nav.language}
    >
      <Globe className="lang-icon" aria-hidden="true" />
      {LANGUAGES.map((item) => (
        <Button
          key={item.code}
          type="button"
          variant="ghost"
          onClick={() => setLang(item.code)}
          className={`lang-btn ${lang === item.code ? "is-active" : ""}`}
          aria-pressed={lang === item.code}
          title={item.native}
        >
          {compact ? item.short : item.native}
        </Button>
      ))}
    </div>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();
  const { t } = useI18n();
  useEffect(() => {
    lastScrollY.current = window.scrollY;
    setScrolled(window.scrollY > 80);
    setHidden(false);
  }, [location.pathname]);
  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      if (y <= 80) {
        setHidden(false);
        lastScrollY.current = y;
        return;
      }
      const delta = y - lastScrollY.current;
      if (Math.abs(delta) < 6) return;
      setHidden(delta > 0);
      lastScrollY.current = y;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <>
      <a className="skip-link" href="#main-content">
        {t.nav.skip}
      </a>
      <header
        className={`site-header ${location.pathname === "/" ? "is-home" : ""} ${scrolled ? "is-scrolled" : ""} ${hidden && !open ? "is-hidden" : ""}`}
      >
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Orbit Eye Center home">
            <img src={images.logo} alt="Orbit Specialty Eye Center" width="100" height="46" />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={
                  item.exact
                    ? location.pathname === item.to ? "page" : undefined
                    : location.pathname.startsWith(item.to) ? "page" : undefined
                }
              >
                {t.nav[item.key]}
              </Link>
            ))}
          </nav>
          <div className="header-end">
            <LanguageSwitcher compact />
            <Link className="header-contact" to="/appointment?service=help">
              {t.nav.appointment}
            </Link>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label={t.nav.menu} className="header-menu">
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetTitle className="sheet-title">Orbit Eye Center</SheetTitle>
                <SheetDescription>{t.footer.tagline1}</SheetDescription>
                <div className="mt-5">
                  <LanguageSwitcher />
                </div>
                <nav aria-label="Mobile navigation" className="sheet-nav flex flex-col gap-4 mt-8">
                  {nav.map((item) => (
                    <SheetClose asChild key={item.to}>
                      <Link
                        to={item.to}
                        aria-current={
                          item.exact
                            ? location.pathname === item.to ? "page" : undefined
                            : location.pathname.startsWith(item.to) ? "page" : undefined
                        }
                      >
                        {t.nav[item.key]}
                      </Link>
                    </SheetClose>
                  ))}
                  <Button variant="orbit" asChild>
                    <Link
                      to="/appointment?service=help"
                      onClick={() => setOpen(false)}
                    >
                      {t.nav.appointment}
                    </Link>
                  </Button>
                  {clinic.phone && (
                    <Button variant="quiet" asChild>
                      <a href={`tel:${clinic.phone}`}>Call the clinic</a>
                    </Button>
                  )}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
export function AppointmentButton({
  service = "help",
  large = false,
}: {
  service?: string;
  large?: boolean;
}) {
  const { t } = useI18n();
  return (
    <Button variant="orbit" size={large ? "lg" : "default"} asChild>
      <Link to={`/appointment?service=${encodeURIComponent(service)}`}>
        {t.nav.appointment} <ArrowRight />
      </Link>
    </Button>
  );
}
const CONTACT_BAND_IMAGES = [
  {
    src: "https://images.pexels.com/photos/9574340/pexels-photo-9574340.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Eye examination consultation at Orbit",
  },
  {
    src: "https://images.pexels.com/photos/5996748/pexels-photo-5996748.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Specialist eye testing",
  },
  {
    src: "https://images.pexels.com/photos/4039400/pexels-photo-4039400.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Ophthalmologist speaking with a patient",
  },
  {
    src: "https://images.pexels.com/photos/5201895/pexels-photo-5201895.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Eye care team",
  },
  {
    src: "https://images.pexels.com/photos/7108406/pexels-photo-7108406.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Patient eye care visit",
  },
  {
    src: "https://images.pexels.com/photos/5754242/pexels-photo-5754242.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Clinical diagnostic equipment",
  },
];

// Parallax strengths per card â€” varied so each image drifts at a different speed
const CARD_PARALLAX_STRENGTHS = [55, -45, 70, -60, 50, -75] as const;

export function Footer() {
  const { t } = useI18n();
  const bgRef = useRef<HTMLImageElement>(null);
  const scatterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bgRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let raf = 0;
    const strength = 160;
    const update = () => {
      raf = 0;
      const parent = el.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (rect.bottom < 0 || rect.top > vh) return;
      const ratio = (rect.top + rect.height / 2 - vh / 2) / vh;
      const offset = Math.max(-strength, Math.min(strength, ratio * -strength));
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.42)`;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Parallax for the scattered contact-band images
  useEffect(() => {
    const scatter = scatterRef.current;
    if (!scatter || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const cards = Array.from(scatter.querySelectorAll<HTMLElement>(".contact-band-img-parallax"));
    if (!cards.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const section = scatter.parentElement;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (rect.bottom < 0 || rect.top > vh) return;
      // ratio: -1 when section top is at viewport bottom, 0 at centre, +1 at viewport top
      const ratio = (vh / 2 - (rect.top + rect.height / 2)) / vh;
      cards.forEach((card, i) => {
        const str = CARD_PARALLAX_STRENGTHS[i] ?? 20;
        const offset = Math.max(-str * 1.4, Math.min(str * 1.4, ratio * str));
        card.style.transform = `translateY(${offset.toFixed(1)}px)`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <section className="contact-band">
        <div className="contact-band-scatter" ref={scatterRef} aria-hidden="true">
          {CONTACT_BAND_IMAGES.map((img, index) => (
            <div key={img.src} className={`contact-band-img contact-band-img--${index}`}>
              <div className="contact-band-img-parallax">
                <img src={img.src} alt={img.alt} loading="lazy" />
              </div>
            </div>
          ))}
        </div>
        <div className="container contact-band-center">
          <Reveal variant="clip-up">
            <SectionHeader
              align="center"
              title={
                <>
                  {t.footer.ready1}
                  <br />
                  {t.footer.ready2}
                </>
              }
              className="mb-0"
            />
          </Reveal>
          <Reveal variant="fade-up" delay={100}>
            <p>
              {t.footer.sub1}
              <br />
              {t.footer.sub2}
            </p>
            <Link className="contact-band-cta" to="/appointment?service=help">
              {t.footer.cta}
            </Link>
          </Reveal>
        </div>
      </section>
      <footer className="site-footer">
        <img
          ref={bgRef}
          className="footer-bg-image"
          src="https://images.pexels.com/photos/33857834/pexels-photo-33857834.jpeg"
          alt=""
          aria-hidden="true"
          loading="lazy"
        />
        <div className="footer-bg-veil" aria-hidden="true" />
        <div className="footer-glass">
          <div className="footer-glass-top">
            <Link to="/" className="footer-brand" aria-label="Orbit Eye Center home">
              <img src={images.logo} alt="Orbit Specialty Eye Center" width="148" height="68" />
            </Link>
          </div>

          <div className="footer-glass-bottom">
            <div>
              <Link to="/appointment?service=help" className="footer-hero-link">
                {t.footer.cta}
              </Link>
            </div>

            <div className="footer-columns">
              <div>
                <h3>{t.footer.explore}</h3>
                <ul>
                  {nav.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to}>{t.nav[item.key]}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3>{t.footer.yourVisit}</h3>
                <ul>
                  <li>
                    <Link to="/appointment?service=help">
                      {t.footer.requestAppt}
                    </Link>
                  </li>
                  <li>
                    <Link to="/faq">{t.footer.commonQuestions}</Link>
                  </li>
                  <li>
                    <Link to="/privacy">{t.footer.privacyInfo}</Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3>{t.footer.contact}</h3>
                <div className="footer-contact-info">
                  <p>{clinic.address}</p>
                  <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
                  {clinic.phone && <a href={`tel:${clinic.phone}`}>{clinic.phone}</a>}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Orbit Eye Center</span>
          <Button
            variant="ghost"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
            className="to-top"
          >
            {t.footer.toTop} <ArrowUp />
          </Button>
        </div>
      </footer>
    </>
  );
}
export function SectionHeader({
  title,
  description,
  align = "left",
  className = "",
}: {
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={`section-header ${align === "center" ? "section-header--center" : ""} ${className}`.trim()}
    >
      <h2>{title}</h2>
      {description ? <p className="section-header-desc">{description}</p> : null}
    </div>
  );
}
export function PageIntro({
  eyebrow,
  title,
  description,
  image = images.hero,
  imageAlt = "Eye-care imagery preserved from Orbitâ€™s original website",
  portrait = false,
  variant = "focus",
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  portrait?: boolean;
  variant?: "focus" | "editorial" | "panorama" | "compact";
}) {
  const { t } = useI18n();
  return (
    <section
      className={`page-intro page-intro--pictured page-intro--${variant} ${portrait ? "page-intro--portrait" : ""}`}
      key={title}
    >
      <div className="page-intro-visual">
        {portrait ? (
          <HeroImage
            className="page-intro-portrait"
            src={image}
            alt={imageAlt}
            priority
            sizes="(max-width: 600px) 65vw, 45vw"
          />
        ) : (
          <ParallaxBackground src={image} alt={imageAlt} priority strength={18} />
        )}
        <div className="page-intro-shade" aria-hidden="true" />
        <div className="container page-intro-heading">
          <div className="breadcrumb">
            <Link to="/">{t.nav.home}</Link> / {eyebrow}
          </div>
          <h1>{title}</h1>
        </div>
      </div>
      <div className="container page-intro-summary">
        <span className="page-intro-signature">
          Orbit Eye Center <span>Addis Ababa</span>
        </span>
        <p>{description}</p>
      </div>
    </section>
  );
}
export class SectionBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? (
      <div className="container section-fallback">
        <p>
          This section is temporarily unavailable. You can still explore our services or contact the
          clinic.
        </p>
        <Link to="/contact" className="text-link">
          Contact Orbit <ArrowRight />
        </Link>
      </div>
    ) : (
      this.props.children
    );
  }
}
const icons = [Eye, Glasses, Focus, ScanEye, ShieldCheck, Baby];
export function ServiceList({ all = false }: { all?: boolean }) {
  const { t } = useI18n();
  return (
    <div className="service-list">
      {(all ? services : services.slice(0, 6)).map((service, index) => {
        const Icon = icons[index % icons.length] ?? Eye;
        const copy = t.servicesText[service.slug];
        return (
          <Reveal key={service.slug} variant="fade-up" delay={(index % 3) * 80} className="flex">
            <Link
              to={`/services/${service.slug}`}
              className="service-item w-full"
            >
              <span className="service-index">{String(index + 1).padStart(2, "0")}</span>
              <h3>{copy?.name ?? service.name}</h3>
              <p>{copy?.description ?? service.description}</p>
              <Icon aria-hidden="true" />
              <span className="service-bottom">
                {t.common.learnMore} <ArrowRight />
              </span>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
export function SpecialistGrid() {
  const { t } = useI18n();
  return (
    <div className="specialist-grid">
      {specialists.map((person, index) => (
        <Reveal key={person.slug} variant="fade-up" delay={index * 90}>
          <Link
            className="specialist-card block"
            to={`/specialists/${person.slug}`}
          >
            <div className="specialist-photo">
              <img src={person.image} alt={person.name} width="400" height="500" loading="lazy" />
            </div>
            <h3>{person.name}</h3>
            <p>{person.title}</p>
            <span className="text-link">
              {t.common.viewProfile} <ArrowUpRight />
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
export function FAQList({
  action,
}: {
  action?: ReactNode;
} = {}) {
  const { t } = useI18n();
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
  const list = t.faqsText.length ? t.faqsText : faqs;
  const toggleItem = (question: string) => {
    setOpenItems((prev) => ({ ...prev, [question]: !prev[question] }));
  };
  return (
    <div className="faq-grid">
      <div className="faq-meta">
        {action && <div className="faq-meta-action">{action}</div>}
      </div>
      <div className="faq-list">
        {list.map(([question, answer]) => {
          const isOpen = !!openItems[question];
          return (
            <div key={question} className={`faq-item ${isOpen ? "is-open" : ""}`}>
              <button
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                onClick={() => toggleItem(question)}
              >
                <span>{question}</span>
                <span className="faq-toggle" aria-hidden="true">
                  <ProcessArrow isOpen={isOpen} />
                </span>
              </button>
              <div className={`faq-panel ${isOpen ? "is-open" : ""}`} aria-hidden={!isOpen}>
                <div className="faq-panel-inner">
                  <p>{answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
const stepImages = [images.consultation, images.optical, images.examination, images.retina];
function ProcessArrow({ isOpen }: { isOpen: boolean }) {
  const stemRef = useRef<SVGLineElement>(null);
  const capRef = useRef<SVGPathElement>(null);
  const tipRef = useRef<SVGPathElement>(null);
  const initialV = useRef<number>(isOpen ? -1 : 1).current;
  const currentRef = useRef<number>(initialV);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const target = isOpen ? -1 : 1;
    const start = currentRef.current;
    if (start === target) return;

    const applyState = (v: number) => {
      currentRef.current = v;
      const tipEndY = 12 + v * 3;
      const cy = 12 + v * 11;
      const capEndY = 12 - v * 5;
      const capCy = 12 - v * 9;
      const stemHalf = Math.abs(v) * 1.8;
      const y1 = 12 - stemHalf;
      const y2 = 12 + stemHalf;

      if (tipRef.current) {
        tipRef.current.setAttribute(
          "d",
          `M3 ${tipEndY.toFixed(2)}Q12 ${cy.toFixed(2)} 21 ${tipEndY.toFixed(2)}`,
        );
      }
      if (capRef.current) {
        capRef.current.setAttribute(
          "d",
          `M8 ${capEndY.toFixed(2)}Q12 ${capCy.toFixed(2)} 16 ${capEndY.toFixed(2)}`,
        );
      }
      if (stemRef.current) {
        stemRef.current.setAttribute("y1", y1.toFixed(2));
        stemRef.current.setAttribute("y2", y2.toFixed(2));
        stemRef.current.style.opacity = Math.abs(v) < 0.03 ? "0" : "1";
      }
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyState(target);
      return;
    }

    const duration = 950;
    const startTime = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      let v: number;

      if (t < 0.43) {
        // Phase 1: eye blinks shut — both curves and stem stay locked together
        const p = t / 0.43;
        v = start * (1 - p * p);
      } else if (t <= 0.57) {
        // Phase 2: hold as a straight horizontal blink line
        v = 0;
      } else {
        // Phase 3: eye opens in the opposite direction — curves and stem stay locked together
        const p = (t - 0.57) / 0.43;
        v = target * (1 - (1 - p) * (1 - p));
      }

      applyState(v);
      if (t < 1) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = 0;
      }
    };

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [isOpen]);

  const initialTipEndY = 12 + initialV * 3;
  const initialCy = 12 + initialV * 11;
  const initialCapEndY = 12 - initialV * 5;
  const initialCapCy = 12 - initialV * 9;
  const initialStemHalf = Math.abs(initialV) * 1.8;

  return (
    <svg
      className="process-arrow"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        ref={capRef}
        className="process-arrow-cap"
        d={`M8 ${initialCapEndY}Q12 ${initialCapCy} 16 ${initialCapEndY}`}
      />
      <line
        ref={stemRef}
        className="process-arrow-stem"
        x1="12"
        y1={12 - initialStemHalf}
        x2="12"
        y2={12 + initialStemHalf}
      />
      <path
        ref={tipRef}
        className="process-arrow-tip"
        d={`M3 ${initialTipEndY}Q12 ${initialCy} 21 ${initialTipEndY}`}
      />
    </svg>
  );
}
export function Journey({ soft = false }: { soft?: boolean } = {}) {
  const [active, setActive] = useState<number | null>(0);
  const { t } = useI18n();
  return (
    <section className={`reference-process ${soft ? "soft-section" : ""}`.trim()}>
      <div className="container">
        <Reveal variant="clip-up">
          <SectionHeader title={t.journey.title} />
        </Reveal>
        {t.journey.steps.map((step, index) => {
          const isOpen = active === index;
          const image = stepImages[index % stepImages.length] ?? images.consultation;
          return (
            <Reveal key={step.name} variant="fade-up" delay={index * 60} className="process-item">
              <Button
                variant="ghost"
                className="process-trigger"
                aria-expanded={isOpen}
                aria-controls={`process-${index}`}
                onClick={() => setActive(isOpen ? null : index)}
              >
                <span>
                  {String(index + 1).padStart(2, "0")} {step.name}
                </span>
                <ProcessArrow isOpen={isOpen} />
              </Button>
              <div
                id={`process-${index}`}
                className={`process-panel ${isOpen ? "is-open" : ""}`}
                aria-hidden={!isOpen}
              >
                <div className="process-panel-inner">
                  <div className="process-content">
                    <img
                      src={image}
                      alt={`${step.caption}, illustrated with Orbitâ€™s original imagery`}
                      width="900"
                      height="550"
                      loading="lazy"
                    />
                    <div>
                      <p>{step.text}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
        <Reveal variant="fade-up" className="mt-8">
          <AppointmentButton large />
        </Reveal>
      </div>
    </section>
  );
}
export function WhyOrbit() {
  const { t } = useI18n();
  return (
    <section className="section faq-section">
      <div className="container">
        <Reveal variant="clip-up">
          <SectionHeader title={`${t.common.seeEyes1} ${t.common.seeEyes2}`} />
        </Reveal>
        <Reveal variant="fade-up" delay={100}>
          <div className="faq-grid">
            <div className="faq-meta">
              <p className="approach-lead">{t.common.approachText}</p>
              <Link className="text-link" to="/about">
                {t.common.getToKnow} <ArrowUpRight />
              </Link>
            </div>
            <div className="faq-list">
              {t.common.values.map((value, index) => (
                <div key={value} className="approach-row">
                  <span>{value}</span>
                  <span className="faq-toggle" aria-hidden="true">
                    [{String(index + 1).padStart(2, "0")}]
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
export function ContactDetails() {
  const { t } = useI18n();
  return (
    <div>
      <h3 className="contact-plan-title">{t.common.hereForHealth}</h3>
      <div className="value-row mt-8">
        <MapPin />
        <span>{clinic.address}</span>
      </div>
      <div className="value-row">
        <Mail />
        <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
      </div>
      {clinic.phone && (
        <div className="value-row">
          <a href={`tel:${clinic.phone}`}>{clinic.phone}</a>
        </div>
      )}
      <p className="mt-5 text-sm">{t.common.confirmDirections}</p>
      <a
        className="text-link mt-4"
        href="https://www.google.com/maps/search/?api=1&query=Orbit+Eye+Center+Shola+Megenagna+Addis+Ababa"
        target="_blank"
        rel="noreferrer"
      >
        {t.common.googleMaps} <ArrowUpRight />
      </a>
    </div>
  );
}
