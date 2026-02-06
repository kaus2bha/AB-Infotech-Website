import { useEffect, useState } from "react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-40% 0px -50% 0px", // triggers when section is centered
        threshold: 0.1,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="navbar">
      <div className="brand">
        {/* logo + name */}
      </div>

      <div className="nav-links">
        <a href="#home" className={activeSection === "home" ? "active" : ""}>
          Home
        </a>
        <a
         href="#about"
        className={activeSection === "about" ? "active" : ""}
        aria-current={activeSection === "about" ? "page" : undefined}>
  About
</a>

        <a href="#services" className={activeSection === "services" ? "active" : ""}>
          Services
        </a>
        <a href="#tech" className={activeSection === "tech" ? "active" : ""}>
          Tech Stack
        </a>
        <a
          href="#collaborations"
          className={activeSection === "collaborations" ? "active" : ""}
        >
          Collaborations
        </a>
        <a
          href="#internship"
          className={activeSection === "internship" ? "active" : ""}
        >
          Internship
        </a>
      </div>
    </nav>
  );
}
