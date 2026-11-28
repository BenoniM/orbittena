import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, type ReactNode } from "react";
import { Header, Footer } from "@/components/orbit/site";
import { MotionSetup } from "@/components/orbit/motion";
import { LanguageProvider } from "@/lib/i18n";
import { reportLovableError } from "./lib/lovable-error-reporting";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Appointment from "./pages/Appointment";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import Media from "./pages/Media";
import Privacy from "./pages/Privacy";
import ServicesIndex from "./pages/ServicesIndex";
import ServiceDetail from "./pages/ServiceDetail";
import SpecialistsIndex from "./pages/SpecialistsIndex";
import SpecialistProfile from "./pages/SpecialistProfile";
import TryOnPage from "./pages/TryOn";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

class ErrorBoundary extends React.Component<
  { children: ReactNode },
  { hasError: boolean; error: unknown }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error: unknown) {
    return { hasError: true, error };
  }
  override componentDidCatch(error: unknown) {
    reportLovableError(error, { boundary: "app_error_boundary" });
  }
  override render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-background px-4">
          <div className="max-w-md text-center">
            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              This page didn't load
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Something went wrong on our end. You can try refreshing or head
              back home.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <button
                onClick={() => {
                  this.setState({ hasError: false, error: null });
                  window.location.reload();
                }}
                className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Try again
              </button>
              <a
                href="/"
                className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                Go home
              </a>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

import React from "react";

export function App() {
  return (
    <LanguageProvider>
      <MotionSetup />
      <ScrollToTop />
      <Header />
      <ErrorBoundary>
        <main id="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/appointment" element={<Appointment />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/media" element={<Media />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/services" element={<ServicesIndex />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/specialists" element={<SpecialistsIndex />} />
            <Route path="/specialists/:slug" element={<SpecialistProfile />} />
            <Route path="/try-on" element={<TryOnPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </ErrorBoundary>
      <Footer />
    </LanguageProvider>
  );
}
