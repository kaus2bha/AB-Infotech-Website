/**
 * About.jsx
 * ---------
 * About section with 2-image gallery (office visuals).
 */

import useSectionTitle from "../hooks/UseSectionTitle";
import office1 from "../assets/Office/office-3.jpeg";
import office2 from "../assets/Office/office-2.jpeg";

export default function About() {
  useSectionTitle("about", "About Us");

  return (
    <section id="about" className="section about">
      <h2>About AB Infotech Solutions</h2>

      <div className="about-content">
        {/* Text */}
        <div className="about-text">
          <p>
            We are a growing IT solutions and training organization committed to
            delivering client-centric digital solutions and industry-ready
            talent.
          </p>

          <p>
            Our team works on live and major client-based projects, ensuring real
            business impact. Along with professional services, we provide
            hands-on internship opportunities where interns gain exposure to
            actual corporate environments, tools, and project workflows.
          </p>

          <p>
            We believe in innovation, integrity, and continuous learning.
          </p>
        </div>

        {/* Image grid (2 images) */}
        <div className="about-gallery two-images">
          <img src={office1} alt="AB Infotech office workspace" loading="lazy" />
          <img src={office2} alt="Team collaboration at AB Infotech" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
