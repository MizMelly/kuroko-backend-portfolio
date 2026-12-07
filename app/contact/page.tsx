import type { Metadata } from "next";
import {
  ArrowUpRight,
  Code2,
  Mail,
  MapPin,
  Network,
} from "lucide-react";
import Navbar from "../Navbar";
import SiteFooter from "../SiteFooter";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Kuroko Joy about backend engineering opportunities, project conversations, and software development.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="contact-page">
        <div className="section-wrap">
          <header className="contact-page-heading">
            <p className="eyebrow">
              <span className="section-eyebrow-rule" />
              GET IN TOUCH
            </p>
            <h1>
              <span>Let’s build</span>
              <span>something meaningful.</span>
            </h1>
            <p className="contact-page-intro">
              For backend engineering opportunities, project conversations, or
              a simple hello.
            </p>
          </header>

          <div className="contact-page-grid">
            <address className="contact-page-details">
              <a className="contact-page-detail" href="mailto:Jkuroko@gmail.com">
                <Mail size={21} aria-hidden="true" />
                <span>
                  <small>EMAIL</small>
                  <strong>
                    Jkuroko@gmail.com
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </strong>
                </span>
              </a>
              <a
                className="contact-page-detail"
                href="https://linkedin.com/in/kuroko-joy"
                target="_blank"
                rel="noreferrer"
              >
                <Network size={21} aria-hidden="true" />
                <span>
                  <small>LINKEDIN</small>
                  <strong>
                    Connect with Kuroko Joy
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </strong>
                </span>
              </a>
              <div className="contact-page-detail">
                <MapPin size={21} aria-hidden="true" />
                <span>
                  <small>LOCATION</small>
                  <strong>Nigeria</strong>
                </span>
              </div>
              <a
                className="contact-page-detail"
                href="https://github.com/MizMelly"
                target="_blank"
                rel="noreferrer"
              >
                <Code2 size={21} aria-hidden="true" />
                <span>
                  <small>GITHUB</small>
                  <strong>
                    MizMelly
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </strong>
                </span>
              </a>
            </address>

            <section className="contact-message" aria-labelledby="contact-form-title">
              <h2 id="contact-form-title">Send a message</h2>
              <p className="contact-page-notice">
                Send a message directly to my inbox. You can also reach me by
                email or LinkedIn.
              </p>
              <ContactForm />
            </section>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
