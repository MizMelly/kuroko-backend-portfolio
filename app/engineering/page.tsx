import type { Metadata } from "next";
import {
  ArrowRight,
  CreditCard,
  Database,
  Globe2,
  Mail,
  Monitor,
  Network,
  ScanBarcode,
  Server,
  Ticket,
} from "lucide-react";
import Navbar from "../Navbar";
import SiteFooter from "../SiteFooter";

export const metadata: Metadata = {
  title: "Engineering Approach",
  description:
    "Explore Kuroko Joy's practical backend experience, developing skills, and the HeadlessMary purchase-to-entry architecture.",
};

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

export default function EngineeringPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="section-wrap home-engineering" id="engineering">
          <p className="eyebrow">
            <span className="section-eyebrow-rule" />
            ENGINEERING APPROACH
          </p>
          <h1>
            <span>The work behind</span>
            <span>the experience.</span>
          </h1>
          <p className="engineering-intro">
            Connecting APIs, data, and real-world workflows—with a clear
            distinction between practical experience and the skills I’m
            developing.
          </p>
          <div className="home-engineering-grid">
            {engineeringTopics.map(({ title, description, icon: Icon, label }) => (
              <article className="home-engineering-item" key={title}>
                <div className="engineering-card-topline">
                  <Icon size={25} aria-hidden="true" />
                  <span className={label === "Currently developing" ? "is-learning" : ""}>
                    {label}
                  </span>
                </div>
                <h2>{title}</h2>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className="engineering-proof">
            <h2>Demonstrated experience</h2>
            <p>
              REST API development, relational database work with PostgreSQL
              and Prisma, third-party API integrations, and payment processing
              workflows are part of my practical project experience. HeadlessMary
              provides a concrete example of payment status management,
              transaction references, ticket delivery, and barcode validation.
            </p>
          </div>
          <div className="engineering-proof">
            <h2>Currently developing</h2>
            <p>
              I’m deepening my understanding of scalable REST API architecture,
              transaction management, data validation, authentication and
              authorization, consistent error handling, and API testing with
              tools such as Postman. Pay-Check’s planned role-based workflows
              are an opportunity to develop this approach further.
            </p>
          </div>
        </section>

        <section className="home-architecture" id="architecture">
          <div className="section-wrap">
            <p className="eyebrow">
              <span className="section-eyebrow-rule" />
              01 / HEADLESSMARY ARCHITECTURE
            </p>
            <h2>A connected purchase-to-entry flow.</h2>
            <p className="architecture-intro">
              A conceptual view of the application’s backend workflow—not a
              deployment or database schema specification.
            </p>
            <div
              className="home-architecture-grid"
              aria-label="HeadlessMary logical purchase-to-entry flow"
            >
              {headlessFlow.map(({ title, detail, icon: Icon }, index) => (
                <div className={`home-architecture-step step-${index + 1}`} key={title}>
                  <span className="architecture-index">0{index + 1}</span>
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
      </main>
      <SiteFooter />
    </>
  );
}
