import type { Metadata } from "next";
import {
  Braces,
  Database,
  GitBranch,
  Layers,
  Mail,
  MapPin,
  Plug,
} from "lucide-react";
import Navbar from "../Navbar";
import SiteFooter from "../SiteFooter";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Kuroko Joy, a Nigeria-based software developer focused on backend engineering, APIs, and database-driven applications.",
};

const skillGroups = [
  {
    title: "Backend",
    icon: Braces,
    skills: ["Node.js", "Express.js", "TypeScript", "JavaScript", "REST API development"],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["PostgreSQL", "Prisma ORM", "Database design", "Relational data modelling"],
  },
  {
    title: "Developer tools",
    icon: GitBranch,
    skills: ["Git", "GitHub", "Postman", "VS Code"],
  },
  {
    title: "Integrations",
    icon: Plug,
    skills: ["Flutterwave", "Axios", "Third-party API integration"],
  },
  {
    title: "Other technologies",
    icon: Layers,
    skills: ["React", "Flutter", "React Native"],
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="home-about" id="about">
          <div className="section-wrap about-inner">
            <div className="about-intro">
              <p className="eyebrow">
                <span className="section-eyebrow-rule" />
                ABOUT ME
              </p>
              <h1 className="about-page-title">
                A practical developer.
                <span>A backend-focused mindset.</span>
              </h1>
              <p className="about-location">
                <MapPin size={14} aria-hidden="true" />
                Based in Nigeria
              </p>
            </div>
            <div className="about-content">
              <div className="about-identity">
                <h2>Kuroko Oritsegbemi Joy</h2>
                <p>Backend Software Developer</p>
              </div>
              <div className="about-description">
                <p>
                  I’m Kuroko Joy, a Nigeria-based software developer with
                  practical experience in web and mobile application development,
                  backend services, API integrations, and relational databases.
                </p>
                <p>
                  My work with Node.js, Express.js, TypeScript, PostgreSQL, and
                  Prisma has drawn me toward backend-focused engineering:
                  designing data relationships, connecting external services,
                  and working through the workflows behind real-world
                  applications.
                </p>
                <p>
                  I’m especially interested in scalable backend architecture,
                  transaction processing, and database management. I’m
                  continuing to develop my approach to authentication,
                  authorization, validation, error handling, and API testing as
                  I grow into a backend engineering role.
                </p>
                <p>
                  I’m looking for an opportunity to contribute thoughtfully,
                  learn from an engineering team, and help build reliable
                  software.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="home-skills" aria-labelledby="skills-heading">
          <div className="section-wrap">
            <p className="eyebrow">
              <span className="section-eyebrow-rule" />
              01 / TECHNICAL SKILLS
            </p>
            <h2 id="skills-heading">The tools behind the work.</h2>
            <p className="skills-intro">
              A practical toolkit, built through projects and continued learning.
            </p>
            <div className="home-skills-grid">
              {skillGroups.map(({ title, icon: Icon, skills }) => (
                <article className="home-skill-card" key={title}>
                  <Icon size={24} aria-hidden="true" />
                  <h3>{title}</h3>
                  <ul>
                    {skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="home-contact" id="contact">
          <div className="section-wrap home-contact-inner">
            <div>
              <p className="eyebrow">
                <span className="section-eyebrow-rule" />
                LET’S CONNECT
              </p>
              <h2>Good systems start with a conversation.</h2>
              <p>Let’s talk about backend opportunities and meaningful software.</p>
            </div>
            <a
              className="button button-primary home-contact-button"
              href="mailto:Jkuroko@gmail.com"
            >
              Get in touch <Mail size={16} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
