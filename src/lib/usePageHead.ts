import { useEffect } from "react";

/**
 * Sets document.title and meta description for the current page.
 * Replaces TanStack Router's head() function for client-side-only routing.
 */
export function usePageHead(title: string, description: string) {
  useEffect(() => {
    const fullTitle = `${title}${title.includes("Addis Ababa") ? "" : " in Addis Ababa"} | Orbit Eye Center`;
    document.title = fullTitle;

    // Update or create meta description
    let metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (metaDesc) {
      metaDesc.content = description;
    } else {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      metaDesc.content = description;
      document.head.appendChild(metaDesc);
    }

    // Update og:title
    let ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.content = fullTitle;
    }

    // Update og:description
    let ogDesc = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.content = description;
    }
  }, [title, description]);
}
