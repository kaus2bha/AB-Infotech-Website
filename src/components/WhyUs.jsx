/**
 * WhyUs.jsx
 * ---------
 * "Why Choose Us" section highlighting key differentiators.
 * Builds trust and credibility for clients and interns.
 */
import useSectionTitle from "../hooks/UseSectionTitle";

export default function WhyUs() {
    useSectionTitle("why-us", "Why Choose Us");

  return (
    <section id="why-us" className="section why-us">
      <h2>Why Choose AB Infotech Solutions</h2>

      {/* Key differentiators */}
      <ul className="whyus-list">
        <li>Live client project exposure</li>
        <li>Experienced technical mentors</li>
        <li>Industry-relevant solutions</li>
        <li>Quality-focused development</li>
        <li>Career-oriented internship programs</li>
      </ul>

      {/* Brand statement */}
      <p className="whyus-tagline">
        We don’t just build software — we build long-term technology partnerships.
      </p>
    </section>
  );
}
