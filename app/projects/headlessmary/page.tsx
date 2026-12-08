import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Barcode,
  Check,
  CreditCard,
  Database,
  Mail,
  Monitor,
  Network,
  Server,
  Ticket,
} from "lucide-react";
import Navbar from "../../Navbar";
import SiteFooter from "../../SiteFooter";

export const metadata: Metadata = {
  title: "HeadlessMary Case Study",
  description:
    "A backend case study of HeadlessMary, an event ticketing platform with payment processing, ticket delivery and barcode-based check-in.",
};

const contributions = [
  "Backend API development",
  "Payment integration and status management",
  "Ticket generation and email delivery",
  "Barcode validation and duplicate check-in prevention",
  "Transaction references and payment reconciliation",
];

const architecture = [
  { title: "Customer", detail: "Starts a ticket purchase", icon: Network },
  { title: "React frontend", detail: "Collects purchase details", icon: Monitor },
  { title: "Express API", detail: "Coordinates the workflow", icon: Server },
  { title: "PostgreSQL", detail: "Stores related records", icon: Database },
  { title: "Flutterwave", detail: "Processes the payment", icon: CreditCard },
  { title: "Ticket generation", detail: "Follows confirmed payment", icon: Ticket },
  { title: "Email delivery", detail: "Delivers the ticket", icon: Mail },
  { title: "Barcode validation", detail: "Checks admission status", icon: Barcode },
];

function CaseSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="headless-case-row">
      <h2>{title}</h2>
      <div className="headless-case-content">{children}</div>
    </section>
  );
}

export default function HeadlessMaryCaseStudy() {
  return (
    <>
      <Navbar />
      <main className="headless-case-page">
        <div className="headless-case-container">
          <header className="headless-case-header">
            <div className="headless-case-breadcrumb">
              <Link href="/projects">
                <ArrowLeft size={14} aria-hidden="true" />
                Back to projects
              </Link>
              <span className="headless-case-featured">
                <span aria-hidden="true" />
                Featured project
              </span>
            </div>
            <h1>
              HeadlessMary<span>.</span>
            </h1>
            <p>
              An event ticketing platform connecting online payments, ticket
              generation, and barcode-based event check-in.
            </p>
            <div className="project-tags headless-case-tags" aria-label="Technology stack">
              {["Node.js", "Express.js", "PostgreSQL", "Prisma", "Flutterwave"].map(
                (technology) => (
                  <span key={technology}>{technology}</span>
                ),
              )}
            </div>
          </header>

          <CaseSection title="Project contributions">
            <ul className="headless-case-contributions">
              {contributions.map((contribution) => (
                <li key={contribution}>
                  <Check size={16} aria-hidden="true" />
                  {contribution}
                </li>
              ))}
            </ul>
          </CaseSection>

          <CaseSection title="Problem statement">
            <p>
              An event purchase involves more than collecting a payment. A
              ticket must be associated with the correct purchase, delivered to
              the customer, and accepted only once at the entrance. Payment
              status and transaction references need to remain traceable
              throughout the process.
            </p>
          </CaseSection>

          <CaseSection title="Solution">
            <p>
              HeadlessMary brings online ticket purchases, Flutterwave payments,
              ticket generation, email delivery, and barcode-based event
              check-in into a connected application workflow. My backend work
              covers the APIs and data-driven processes supporting that
              experience.
            </p>
          </CaseSection>

          <CaseSection title="Backend architecture">
            <p>
              A React frontend communicates with an Express API running on
              Node.js. The API coordinates access to PostgreSQL through Prisma,
              payment communication with Flutterwave, and the ticket delivery
              and validation workflows. The diagram below is a logical flow, not
              a claim about a particular deployment topology.
            </p>
          </CaseSection>

          <CaseSection title="Database design">
            <p>
              The domain links events, ticket purchases, transaction
              references, payment states, and ticket admission status.
              Relational modelling supports tracing a ticket back to its
              purchase and recording whether it has been used. This is a
              conceptual overview; exact table definitions and schema
              constraints are not published here.
            </p>
          </CaseSection>

          <CaseSection title="API workflow">
            <p>
              The frontend sends purchase details to the backend. The API
              coordinates the purchase and payment records, manages the payment
              status, and connects confirmed purchases to ticket generation.
              At the event entrance, the validation workflow checks the
              presented ticket and its check-in status. Specific endpoint names
              are not listed without repository documentation.
            </p>
          </CaseSection>

          <CaseSection title="Payment processing flow">
            <p>
              Flutterwave handles payment processing. The backend manages
              transaction references and payment status, supporting
              reconciliation between a purchase and its payment. Ticket
              fulfilment follows payment confirmation rather than assuming
              starting a payment means it succeeded.
            </p>
          </CaseSection>

          <CaseSection title="Ticket validation flow">
            <p>
              A barcode identifies the ticket during event check-in. Validation
              considers the ticket’s admission status and prevents repeat
              check-in. The check-in record is part of the ticket workflow, so
              ticket delivery and admission remain connected.
            </p>
          </CaseSection>

          <CaseSection title="Technical challenges & implementation decisions">
            <p>
              The important concerns are matching payments to purchases,
              managing changing payment states, keeping transaction references
              traceable, and preventing duplicate ticket use. Node.js and
              Express support the API layer, while Prisma and PostgreSQL support
              relational data management. Exact concurrency controls, retry
              policies, and deployment details require additional implementation
              evidence and are not claimed here.
            </p>
          </CaseSection>

          <section className="headless-case-architecture">
            <h2>System architecture</h2>
            <div
              className="headless-architecture-grid"
              aria-label="HeadlessMary logical purchase-to-entry flow"
            >
              {architecture.map(({ title, detail, icon: Icon }, index) => (
                <div
                  className={`headless-architecture-wrap headless-architecture-wrap-${index + 1}`}
                  key={title}
                >
                  <article className="headless-architecture-card">
                    <span className="headless-architecture-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon size={22} aria-hidden="true" />
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </article>
                  {index % 4 < 3 ? (
                    <ArrowRight
                      className="headless-architecture-arrow"
                      size={16}
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
              ))}
            </div>
            <p className="headless-architecture-note">
              <ArrowRight size={15} aria-hidden="true" />
              Logical purchase-to-entry flow. The Express API coordinates
              database access and payment communication; the database does not
              call the gateway directly.
            </p>
          </section>

          <div className="headless-case-footer">
            <span>
              <Network size={16} aria-hidden="true" />
              <span>
                Client project - source code is private -{" "}
                <a
                  href="https://www.headlessmary.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  www.headlessmary.com
                </a>
              </span>
            </span>
            <a className="button button-primary" href="mailto:Jkuroko@gmail.com">
              Ask about this project
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </main>
      <section className="home-contact headless-case-contact-band">
        <div className="section-wrap home-contact-inner">
          <div>
            <p className="eyebrow">
              <span className="section-eyebrow-rule" />
              LET’S CONNECT
            </p>
            <h2>Good systems start with a conversation.</h2>
            <p>Let’s talk about backend opportunities and meaningful software.</p>
          </div>
          <Link className="button button-primary home-contact-button" href="/contact">
            Get in touch <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
