/**
 * Footer.jsx
 * ----------
 * Site footer containing company info, contact details, leadership info,
 * and social media links.
 */

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Company Info */}
        <div className="footer-block">
          <h3>AB INFOTECH SOLUTIONS Pvt Ltd</h3>
          <p>
            Office No. 208–209, <br />
            Goodwill Square Mall,<br />
            Dhanori, Pune – 411015,<br />
            Maharashtra, India.
          </p>
        </div>

        {/* Contact Info */}
        <div className="footer-block">
          <h4>Contact</h4>
          <p>
            📧{" "}
            <a href="mailto:hr@abinfotechsolutions.com">
              hr@abinfotechsolutions.com
            </a>
          </p>
          <p>
            📞{" "}
            <a href="tel:+919545897754">+91 95458 97754</a> <br />
            📞{" "}
            <a href="tel:+918999897754">+91 89998 97754</a>
          </p>
        </div>

        {/* Leadership */}
        <div className="footer-block">
          <h4>Leadership</h4>
          <p>CEO & Founder President</p>
          <p>
            <strong>Akshay Ashok Bhalerao</strong>
          </p>
        </div>

        {/* Socials */}
        <div className="footer-block">
          <h4>Follow Us</h4>
          <p>
            📸{" "}
            <a
              href="https://www.instagram.com/ab_infotech_solutions_pvt_ltd/"
              target="_blank"
              rel="noopener noreferrer"
            >
              @ab_infotech_solutions_pvt_ltd
            </a>
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} AB Infotech Solutions Pvt Ltd. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
