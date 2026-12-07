import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Barcode,
  CreditCard,
  Database,
  Monitor,
  Package,
  Ticket,
} from "lucide-react";
import Navbar from "../Navbar";
import SiteFooter from "../SiteFooter";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Kuroko Joy's backend projects, including HeadlessMary, Pay-Check, and a planned parcel tracking API.",
};

const projects = [
  {
    name: "HeadlessMary",
    category: "EVENT TICKETING & PAYMENTS",
    status: "Featured project",
    statusClass: "status-featured",
    flow: "PAYMENT → TICKET → CHECK-IN",
    leftLabel: "CLIENT",
    centerIcon: Ticket,
    rightLabel: "DATA",
    description:
      "An event ticketing platform connecting online payments, ticket generation, and barcode-based event check-in.",
    technologies: ["Node.js", "Express.js", "PostgreSQL", "Prisma", "Flutterwave"],
    action: "Explore case study",
    href: "/projects/headlessmary",
    leftIcon: Monitor,
    rightIcon: Database,
  },
  {
    name: "Pay-Check",
    category: "TRANSACTION VERIFICATION",
    status: "In development",
    statusClass: "status-development",
    flow: "TRANSFER → VERIFY → MATCH",
    leftLabel: "TRANSFER",
    centerIcon: CreditCard,
    rightLabel: "INVOICE",
    description:
      "A Windows desktop system being developed to help mall staff match incoming bank transfers to customer invoices.",
    technologies: ["Node.js", "Express.js", "TypeScript", "PostgreSQL"],
    action: "View project overview",
    overview:
      "Backend API planning and development are in progress. The intended workflow includes Platform Admin, Mall Admin, Supervisor and Cashier roles; transaction verification and invoice matching are not presented as completed features.",
    leftIcon: Monitor,
    rightIcon: Database,
  },
  {
    name: "Parcel Tracking API",
    category: "LOGISTICS & TRACKING",
    status: "Planned project",
    statusClass: "status-planned",
    flow: "PARCEL → TRACK → DELIVER",
    leftLabel: "SHIPPER",
    centerIcon: Package,
    rightLabel: "DELIVERY",
    description:
      "A planned logistics backend for managing parcels, tracking numbers, shipment updates, and delivery history.",
    technologies: ["Node.js", "Express.js", "TypeScript", "PostgreSQL", "Prisma"],
    action: "View project plan",
    overview:
      "Upcoming project concept only. Parcel records, tracking history and delivery status updates have not been implemented.",
    leftIcon: Monitor,
    rightIcon: Barcode,
  },
];

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="projects-page">
        <section className="section-wrap projects-page-inner">
          <div className="home-section-heading projects-heading">
            <div>
              <p className="eyebrow">
                <span className="section-eyebrow-rule" />
                01 / SELECTED WORK
              </p>
              <h1 className="projects-title">
                <span>Real problems.</span>
                <span>Purposeful systems.</span>
              </h1>
              <p>
                A look at my backend work, current development, and upcoming
                projects. Each project is labelled to reflect its stage.
              </p>
            </div>
          </div>

          <div className="home-project-grid">
            {projects.map((project) => {
              const LeftIcon = project.leftIcon;
              const CenterIcon = project.centerIcon;
              const RightIcon = project.rightIcon;

              return (
                <article className="home-project-card" key={project.name}>
                  <div className="project-card-visual">
                    <div className="project-flow-diagram">
                      <div className="project-flow-side">
                        <LeftIcon size={21} aria-hidden="true" />
                        <span>{project.leftLabel}</span>
                      </div>
                      <span className="project-flow-line" />
                      <div className="project-flow-center">
                        <CenterIcon size={27} aria-hidden="true" />
                      </div>
                      <span className="project-flow-line" />
                      <div className="project-flow-side">
                        <RightIcon size={21} aria-hidden="true" />
                        <span>{project.rightLabel}</span>
                      </div>
                    </div>
                    <span className="project-visual-caption">{project.flow}</span>
                  </div>
                  <div className="home-project-body">
                    <p className={`home-project-status ${project.statusClass}`}>
                      <span />
                      {project.status}
                    </p>
                    <h2>{project.name}</h2>
                    <p className="home-project-category">{project.category}</p>
                    <p className="home-project-description">{project.description}</p>
                    <div className="project-tags">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                    {project.href ? (
                      <Link className="home-project-link" href={project.href}>
                        {project.action}
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </Link>
                    ) : (
                      <details className="project-overview">
                        <summary>
                          {project.action}
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </summary>
                        <div>
                          <p>{project.overview}</p>
                        </div>
                      </details>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <p className="projects-repository-note">
            Visit the{" "}
            <a href="https://github.com/MizMelly" target="_blank" rel="noreferrer">
              GitHub profile
            </a>
            . Individual project repository links have not been confirmed yet.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
