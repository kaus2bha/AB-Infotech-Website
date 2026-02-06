// Hero.jsx
import officeBg from "../assets/Office/abis-office.png";

export default function Hero() {
  return (
    <section
      className="hero hero-bg"
      style={{
        backgroundImage: `linear-gradient(rgba(2,6,23,0.75), rgba(2,6,23,0.85)), url(${officeBg})`,
      }}
    >
      <div className="hero-content">
        <h1>Empowering Businesses with Smart Digital Solutions</h1>
        <p className="hero-subtitle">
          We are a technology-driven IT company delivering innovative solutions in
          Web & Java Development, Cyber Security, Cloud Computing, and Data Analysis.
          Our focus is on building scalable, secure, and high-performance systems
          while nurturing future tech professionals through real-world internship programs.
        </p>

        <div className="hero-cta">
          <a href="#services" className="btn btn-primary">Our Services</a>
          <a href="#internship" className="btn btn-secondary">Join Internship</a>
        </div>
      </div>
    </section>
  );
}
