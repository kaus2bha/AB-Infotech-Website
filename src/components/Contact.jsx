/**
 * Contact.jsx
 * -----------
 * Contact information section.
 * Static content only (no backend form submission).
 */
import useSectionTitle from "../hooks/UseSectionTitle"; 

export default function Contact() {
  useSectionTitle("contact", "Contact Us");

  return (
    <section id="contact" className="section">
      <h2>Contact Us</h2>

      {/* Static company contact details */}
      <p>Email: contact@abinfotech.com</p>
      <p>Location: India</p>
      <p>Phone: +91 90000 00000</p>
    </section>
  );
}
