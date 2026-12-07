import { Code2, Mail, Network } from "lucide-react";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-inner">
        <Link className="footer-brand" href="/#home">
          <span>
            <strong>Kuroko Joy.</strong>
            <small>Backend Software Developer · Nigeria</small>
          </span>
        </Link>
        <p className="copyright">© 2026 Kuroko Joy</p>
        <div className="footer-links" aria-label="Social links">
          <a
            href="https://github.com/MizMelly"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            <Code2 size={16} aria-hidden="true" />
          </a>
          <a
            href="https://linkedin.com/in/kuroko-joy"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Network size={16} aria-hidden="true" />
          </a>
          <a href="mailto:Jkuroko@gmail.com" aria-label="Email Kuroko Joy">
            <Mail size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
