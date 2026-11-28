import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { App } from "@/App";
import { services, specialists } from "@/lib/orbit";

describe("App routing", () => {
  const paths = [
    "/",
    "/about",
    "/services",
    "/specialists",
    "/media",
    "/contact",
    "/faq",
    "/privacy",
    "/appointment",
    "/try-on",
    ...services.map((service) => `/services/${service.slug}`),
    ...specialists.map((person) => `/specialists/${person.slug}`),
  ];

  it.each(paths)("renders the clinic page at %s without 404", (path) => {
    const { queryByText } = render(
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>,
    );
    expect(queryByText("Page not found")).toBeNull();
  });

  it("renders 404 for unknown routes", () => {
    const { getByText } = render(
      <MemoryRouter initialEntries={["/non-existent-route"]}>
        <App />
      </MemoryRouter>,
    );
    expect(getByText("Page not found")).toBeInTheDocument();
  });
});
