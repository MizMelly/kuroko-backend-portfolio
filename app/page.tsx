import Link from "next/link";
import {
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  ArrowLeftRight,
  Barcode,
  Braces,
  Code2,
  CreditCard,
  Database,
  Globe2,
  Mail,
  MapPin,
  Monitor,
  Network,
  Package,
  ScanBarcode,
  Server,
  TableProperties,
  Ticket,
} from "lucide-react";
import Navbar from "./Navbar";
import SiteFooter from "./SiteFooter";

const engineeringTopics = [
  {
    title: "API development",
    description:
      "REST APIs, third-party integrations, and request-to-response workflows.",
    icon: Server,
    label: "Practical experience",
  },
  {
    title: "Relational data",
    description:
      "Database design, data relationships, PostgreSQL, and Prisma ORM.",
    icon: Database,
    label: "Practical experience",
  },
  {
    title: "Payment workflows",
    description:
      "Payment status, transaction references, reconciliation, and ticket fulfilment.",
    icon: CreditCard,
    label: "Practical experience",
  },
  {
    title: "Reliable systems",
    description:
      "Developing my approach to scalable architecture, validation, authorization, and error handling.",
    icon: Globe2,
    label: "Currently developing",
  },
];

const headlessFlow = [
  { title: "Customer", detail: "Starts a ticket purchase", icon: Network },
  { title: "React frontend", detail: "Collects purchase details", icon: Monitor },
  { title: "Express API", detail: "Coordinates the workflow", icon: Server },
  { title: "PostgreSQL", detail: "Stores related records", icon: Database },
  { title: "Flutterwave", detail: "Processes the payment", icon: CreditCard },
  { title: "Ticket generation", detail: "Follows confirmed payment", icon: Ticket },
  { title: "Email delivery", detail: "Delivers the ticket", icon: Mail },
  { title: "Barcode validation", detail: "Checks admission status", icon: ScanBarcode },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero-section section-wrap" id="home">
          <div className="hero-main">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow">
                <span className="hero-eyebrow-rule" aria-hidden="true" />
                Backend Software Developer
              </p>
              <h1>
                <span className="hero-title-line">Building reliable</span>
                <span className="hero-title-line">backend systems</span>
                <span className="hero-title-line">
                  that power <span className="hero-title-accent">real-world</span>
                </span>
                <span className="hero-title-line hero-title-accent">applications.</span>
              </h1>
              <p className="hero-summary">
                I’m <strong>Kuroko Joy</strong>, a software developer focused on
                backend engineering, API development, database-driven applications
                and reliable software solutions.
              </p>
              <div className="hero-stack" aria-label="Technology stack">
                {["Node.js", "Express.js", "TypeScript", "PostgreSQL", "Prisma"].map(
                  (item) => <span key={item}>{item}</span>,
                )}
              </div>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  Explore my projects <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a className="button button-secondary" href="/contact">
                  Contact me <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
              <p className="hero-location">
                <MapPin size={15} aria-hidden="true" /> Based in Nigeria
              </p>
            </div>

            <figure className="hero-architecture" aria-labelledby="hero-architecture-caption">
              <svg
                className="hero-connections"
                viewBox="0 0 700 450"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M183 115H250V177" />
                <path d="M517 115V224H422" />
                <path d="M183 339H250V276" />
                <path d="M517 339V276H422" />
                <path d="M517 115V339" />
                <circle cx="517" cy="224" r="3.5" />
              </svg>
              <div className="diagram-label">APPLICATION LAYER</div>
              <div className="diagram-node diagram-client">
                <Code2 size={22} aria-hidden="true" />
                <strong>Client application</strong>
              </div>
              <div className="diagram-node diagram-database">
                <TableProperties size={17} aria-hidden="true" />
                <strong>PostgreSQL</strong>
              </div>
              <div className="diagram-node diagram-api">
                <Braces size={17} aria-hidden="true" />
                <strong>Express API</strong>
                <span>Node.js / TypeScript</span>
              </div>
              <div className="diagram-node diagram-request">
                <Braces size={22} aria-hidden="true" />
                <strong>REST request</strong>
              </div>
              <div className="diagram-node diagram-payment">
                <ArrowLeftRight size={20} aria-hidden="true" />
                <strong>Payment gateway</strong>
              </div>
              <p className="diagram-process">validate · process · respond</p>
              <figcaption className="diagram-caption" id="hero-architecture-caption">
                Connected by design. Reliable by intent.
              </figcaption>
            </figure>
          </div>

          <div className="hero-bottom-bar">
            <div className="hero-focus-list">
              <span className="hero-focus-primary"><Code2 size={15} aria-hidden="true" /> Built around the backend</span>
              <span>REST APIs</span>
              <span>Relational databases</span>
              <span>Payment integrations</span>
            </div>
            <a className="scroll-cue" href="#projects">
              Scroll to explore <ArrowDown size={14} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="section-wrap home-projects" id="projects">
          <div className="home-section-heading projects-heading">
            <div>
              <p className="eyebrow"><span className="section-eyebrow-rule" />01 / SELECTED WORK</p>
              <h2 className="projects-title">
                <span>Real problems.</span>
                <span>Purposeful systems.</span>
              </h2>
              <p>
                A look at my backend work, current development, and upcoming
                projects. Each project is labelled to reflect its stage.
              </p>
            </div>
            <Link className="home-section-link" href="/projects">
              All projects <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="home-project-grid" id="project-cards">
            <article className="home-project-card">
              <div className="project-card-visual">
                <div className="project-flow-diagram">
                  <div className="project-flow-side"><Monitor size={21} /><span>CLIENT</span></div>
                  <span className="project-flow-line" />
                  <div className="project-flow-center"><Ticket size={27} /></div>
                  <span className="project-flow-line" />
                  <div className="project-flow-side"><Database size={21} /><span>DATA</span></div>
                </div>
                <span className="project-visual-caption">PAYMENT → TICKET → CHECK-IN</span>
              </div>
              <div className="home-project-body">
                <p className="home-project-status status-featured"><span />Featured project</p>
                <h3>HeadlessMary</h3>
                <p className="home-project-category">EVENT TICKETING &amp; PAYMENTS</p>
                <p className="home-project-description">
                  An event ticketing platform connecting online payments, ticket
                  generation, and barcode-based event check-in.
                </p>
                <div className="project-tags">
                  {["Node.js", "Express.js", "PostgreSQL", "Prisma", "Flutterwave"].map(
                    (tag) => <span key={tag}>{tag}</span>,
                  )}
                </div>
                <Link className="home-project-link" href="/projects/headlessmary">
                  Explore case study <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className="home-project-card">
              <div className="project-card-visual">
                <div className="project-flow-diagram">
                  <div className="project-flow-side"><Monitor size={21} /><span>TRANSFER</span></div>
                  <span className="project-flow-line" />
                  <div className="project-flow-center"><CreditCard size={26} /></div>
                  <span className="project-flow-line" />
                  <div className="project-flow-side"><Database size={21} /><span>INVOICE</span></div>
                </div>
                <span className="project-visual-caption">TRANSFER → VERIFY → MATCH</span>
              </div>
              <div className="home-project-body">
                <p className="home-project-status status-development"><span />In development</p>
                <h3>Pay-Check</h3>
                <p className="home-project-category">TRANSACTION VERIFICATION</p>
                <p className="home-project-description">
                  A Windows desktop system being developed to help mall staff
                  match incoming bank transfers to customer invoices.
                </p>
                <div className="project-tags">
                  {["Node.js", "Express.js", "TypeScript", "PostgreSQL"].map(
                    (tag) => <span key={tag}>{tag}</span>,
                  )}
                </div>
                <details className="project-overview">
                  <summary>View project overview <ArrowUpRight size={15} aria-hidden="true" /></summary>
                  <div>
                    <p>
                      Backend API planning and development are in progress. The
                      intended workflow includes Platform Admin, Mall Admin,
                      Supervisor and Cashier roles; transaction verification and
                      invoice matching are not presented as completed features.
                    </p>
                  </div>
                </details>
              </div>
            </article>

            <article className="home-project-card">
              <div className="project-card-visual">
                <div className="project-flow-diagram">
                  <div className="project-flow-side"><Monitor size={21} /><span>SHIPPER</span></div>
                  <span className="project-flow-line" />
                  <div className="project-flow-center"><Package size={26} /></div>
                  <span className="project-flow-line" />
                  <div className="project-flow-side"><Barcode size={21} /><span>DELIVERY</span></div>
                </div>
                <span className="project-visual-caption">PARCEL → TRACK → DELIVER</span>
              </div>
              <div className="home-project-body">
                <p className="home-project-status status-planned"><span />Planned project</p>
                <h3>Parcel Tracking API</h3>
                <p className="home-project-category">LOGISTICS &amp; TRACKING</p>
                <p className="home-project-description">
                  A planned logistics backend for managing parcels, tracking
                  numbers, shipment updates, and delivery history.
                </p>
                <div className="project-tags">
                  {["Node.js", "Express.js", "TypeScript", "PostgreSQL", "Prisma"].map(
                    (tag) => <span key={tag}>{tag}</span>,
                  )}
                </div>
                <details className="project-overview">
                  <summary>View project plan <ArrowUpRight size={15} aria-hidden="true" /></summary>
                  <div>
                    <p>
                      Upcoming project concept only. Parcel records, tracking
                      history and delivery status updates have not been implemented.
                    </p>
                  </div>
                </details>
              </div>
            </article>
          </div>
          <p className="projects-repository-note">
            GitHub repositories: links pending. No repository links have been
            provided yet.
          </p>
        </section>

        <section className="home-about-preview" id="about">
          <div className="section-wrap home-about-preview-inner">
            <div className="home-about-preview-heading">
              <p className="eyebrow"><span className="section-eyebrow-rule" />02 / ABOUT ME</p>
              <h2>Behind every good experience is a reliable backend.</h2>
            </div>
            <div className="home-about-preview-copy">
              <p>
                My experience spans web and mobile applications, backend
                services, API integrations, and relational databases. I’m now
                focusing that experience on the systems that make applications work.
              </p>
              <p>
                With Node.js, Express.js, TypeScript, PostgreSQL, and Prisma,
                I’m building practical experience in database-driven applications
                and dependable software workflows.
              </p>
              <Link className="home-section-link about-more-link" href="/about">
                More about me <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section
          className="section-wrap home-engineering home-engineering-preview"
          id="engineering"
          aria-labelledby="home-engineering-title"
        >
          <p className="eyebrow">
            <span className="section-eyebrow-rule" />
            03 / BACKEND ENGINEERING
          </p>
          <h2 id="home-engineering-title">Thinking beyond the endpoint.</h2>
          <div className="home-engineering-grid">
            {engineeringTopics.map(({ title, description, icon: Icon, label }) => (
              <article className="home-engineering-item" key={title}>
                <Icon size={25} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
                <span
                  className={`engineering-topic-label${label === "Currently developing" ? " is-learning" : ""}`}
                >
                  {label}
                </span>
              </article>
            ))}
          </div>
          <Link className="home-section-link engineering-more-link" href="/engineering">
            Explore my engineering approach
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </section>

        <section
          className="home-architecture home-architecture-preview"
          id="architecture"
          aria-labelledby="home-architecture-title"
        >
          <div className="section-wrap">
            <p className="eyebrow">
              <span className="section-eyebrow-rule" />
              04 / SYSTEM ARCHITECTURE
            </p>
            <h2 id="home-architecture-title">
              From payment to the event entrance.
            </h2>
            <p className="architecture-intro">
              The HeadlessMary purchase-to-entry workflow, connected end to end.
            </p>
            <div
              className="home-architecture-grid"
              aria-label="HeadlessMary logical purchase-to-entry flow"
            >
              {headlessFlow.map(({ title, detail, icon: Icon }, index) => (
                <div
                  className={`home-architecture-step step-${index + 1}`}
                  key={title}
                >
                  <span className="architecture-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Icon size={24} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              ))}
            </div>
            <p className="home-architecture-note">
              <ArrowRight size={15} aria-hidden="true" />
              Logical purchase-to-entry flow. The Express API coordinates
              database access and payment communication; the database does not
              call the gateway directly.
            </p>
          </div>
        </section>

        <section className="home-github" id="github">
          <div className="section-wrap github-inner">
            <div>
              <p className="eyebrow"><span className="section-eyebrow-rule" />05 / CODE &amp; COLLABORATION</p>
              <h2>A closer look at the code.</h2>
              <p>
                Explore my GitHub profile. Individual project repository links
                will be added when confirmed.
              </p>
            </div>
            <a
              className="github-profile-link"
              href="https://github.com/MizMelly"
              target="_blank"
              rel="noreferrer"
            >
              <svg
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.305.762-1.605-2.665-.304-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.5 11.5 0 0 1 6.006 0c2.292-1.552 3.298-1.23 3.298-1.23.655 1.652.243 2.873.12 3.176.77.84 1.235 1.91 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.814 1.103.814 2.222v3.293c0 .322.216.694.825.576C20.565 22.092 24 17.597 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              Visit GitHub profile
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="home-contact" aria-labelledby="home-contact-title">
          <div className="home-contact-inner">
            <div>
              <p className="eyebrow">
                <span className="section-eyebrow-rule" />
                LET&apos;S CONNECT
              </p>
              <h2 id="home-contact-title">
                Good systems start with a conversation.
              </h2>
              <p>Let’s talk about backend opportunities and meaningful software.</p>
            </div>
            <Link className="button button-primary home-contact-button" href="/contact">
              Get in touch <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>

      </main>

      <SiteFooter />
    </>
  );
}
