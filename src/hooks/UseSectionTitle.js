import { useEffect } from "react";

/**
 * useSectionTitle
 * ----------------
 * Updates the document title when a given section enters the viewport.
 * Uses IntersectionObserver for scroll-based title updates.
 */
export default function useSectionTitle(id, title) {
  useEffect(() => {
    const section = document.getElementById(id);
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          document.title = `${title} | AB Infotech Solutions`;
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, [id, title]);
}
