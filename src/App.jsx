/**
 * App.jsx
 * --------
 * Root component of the application.
 * Uses React.lazy() for code splitting to lazily load page sections.
 * This improves performance by loading sections only when needed.
 */

import React, { Suspense, lazy } from "react";
import Navbar from "./components/NavBar";
import Collaborations from "./components/Collaborations";

// Lazy load each major section for better performance
const Hero = lazy(() => import("./components/Hero"));
const About = lazy(() => import("./components/About"));
const Services = lazy(() => import("./components/Services"));
const TechStack = lazy(() => import("./components/TechStack"));
const Contact = lazy(() => import("./components/Contact"));
const Internship = lazy(() => import("./components/Internship"));
const WhyUs = lazy(() => import("./components/WhyUs"));
const Footer = lazy(() => import("./components/Footer"));

export default function App() {
  return (
    <>
      {/* Top navigation bar (always loaded immediately) */}
      <Navbar />

      {/* Suspense provides a fallback UI while lazy components load */}
      <Suspense fallback={<div className="loader">Loading content...</div>}>
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Internship />
        <TechStack />
        <Collaborations />
        </Suspense>
        <Footer />
    </>
  );
}
