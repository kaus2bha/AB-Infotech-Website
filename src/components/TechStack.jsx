/**
 * TechStack.jsx
 * -------------
 * Technology stack section with logos.
 */

import useSectionTitle from "../hooks/UseSectionTitle";

// Tech logos
import reactLogo from "../assets/Tech/reactLogo.png";
import tailwindLogo from "../assets/Tech/TailwindLogo.png";
import javaLogo from "../assets/Tech/JavaLogo.png";
import SpringLogo from "../assets/Tech/SpringLogo.png";
import mysqlLogo from "../assets/Tech/mysqlLogo.png";
import postgresLogo from "../assets/Tech/postgresLogo.png";
import dockerLogo from "../assets/Tech/DockerLogo.png";
import ghActionsLogo from "../assets/Tech/ghActionsLogo.png";
import linuxLogo from "../assets/Tech/LinuxLogo.jpg";
import pythonLogo from "../assets/Tech/PythonLogo.jpg";

export default function TechStack() {
  useSectionTitle("tech", "Technology Stack");

  const stack = [
    {
      title: "Frontend",
      items: [
        { name: "React", logo: reactLogo },
        { name: "Tailwind CSS", logo: tailwindLogo },
      ],
    },
    {
      title: "Backend",
      items: [
        { name: "Java", logo: javaLogo },
        { name: "Spring Boot", logo: SpringLogo },
      ],
    },
    {
      title: "Databases",
      items: [
        { name: "MySQL", logo: mysqlLogo },
        { name: "PostgreSQL", logo: postgresLogo },
      ],
    },
    {
      title: "DevOps & Cloud",
      items: [
        { name: "Docker", logo: dockerLogo },
        { name: "GitHub Actions", logo: ghActionsLogo },
        { name: "Linux", logo: linuxLogo },
      ],
    },
    {
      title: "Data & Analytics",
      items: [{ name: "Python", logo: pythonLogo }],
    },
  ];

  return (
    <section id="tech" className="section tech-stack">
      <h2>Technology Stack</h2>

      <div className="tech-grid">
        {stack.map((group) => (
          <div className="tech-card" key={group.title}>
            <h3>{group.title}</h3>

            <div className="tech-items">
              {group.items.map((item) => (
                <div className="tech-item" key={item.name}>
                  <img src={item.logo} alt={`${item.name} logo`} />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
