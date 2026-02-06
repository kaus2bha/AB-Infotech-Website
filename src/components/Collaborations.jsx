/**
 * Collaborations.jsx
 * ------------------
 * Academic Collaborations & MOU Partnerships section with partner logos grid.
 */

import { useEffect, useRef } from "react";
import useSectionTitle from "../hooks/UseSectionTitle";

// Partner logo imports
import p1 from "../assets/partners/partner-1.jpeg";
import p2 from "../assets/partners/partner-2.jpeg";
import p3 from "../assets/partners/partner-3.jpeg";
import p4 from "../assets/partners/partner-4.jpeg";
import p5 from "../assets/partners/partner-5.jpeg";
import p6 from "../assets/partners/partner-6.jpeg";
import p7 from "../assets/partners/partner-7.jpeg";
import p8 from "../assets/partners/partner-8.jpeg";
import p9 from "../assets/partners/partner-9.jpeg";
import p10 from "../assets/partners/partner-10.jpeg";
import p11 from "../assets/partners/partner-11.jpeg";
import p12 from "../assets/partners/partner-12.jpeg";
import p13 from "../assets/partners/partner-13.jpeg";
import p14 from "../assets/partners/partner-14.jpeg";
import p15 from "../assets/partners/partner-15.jpeg";
import p16 from "../assets/partners/partner-16.jpeg";
import p17 from "../assets/partners/partner-17.jpeg";
import p18 from "../assets/partners/partner-18.jpeg";
import p19 from "../assets/partners/partner-19.jpeg";
import p20 from "../assets/partners/partner-20.jpeg";

export default function Collaborations() {
  useSectionTitle("collaborations", "Academic Collaborations");

  const cardsRef = useRef([]);

  useEffect(() => {
    const elements = cardsRef.current.filter(Boolean);

    // Start hidden for animation
    elements.forEach((el) => el.classList.add("hidden"));

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("hidden");
            entry.target.classList.add("visible");
            obs.unobserve(entry.target); // animate once
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const partners = [
    p1, p2, p3, p4, p5,
    p6, p7, p8, p9, p10,
    p11, p12, p13, p14, p15,
    p16, p17, p18, p19, p20,
  ];

  return (
    <section id="collaborations" className="section collaborations">
      <h2>Academic Collaborations & MOU Partnerships</h2>

      {/* Framed MOU content */}
      <div className="mou-frame">
        <p>
          We have established strategic collaborations and Memorandums of
          Understanding (MOU) with reputed engineering and management institutions
          across PAN India.
        </p>

        <p>
          Through these partnerships, we actively hire, train, and deploy
          students from more than <strong>50+ colleges</strong> to fulfill the IT
          workforce and project requirements of our clients. This
          industry–academia model enables us to deliver scalable talent solutions
          while providing students with real-time exposure to live and major
          client-based projects.
        </p>

        <p>
          Our collaboration ecosystem helps organizations access industry-ready
          professionals, while colleges benefit from hands-on learning,
          internships, training programs, and placement support.
        </p>
      </div>

      {/* Logos grid */}
      <div className="partners-grid" aria-label="Partner colleges logos">
        {partners.map((logo, idx) => (
          <div
            className="partner-card"
            key={idx}
            ref={(el) => (cardsRef.current[idx] = el)}
          >
            <img
              src={logo}
              alt={`Partner college ${idx + 1} logo`}
              loading="lazy"
              decoding="async"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
