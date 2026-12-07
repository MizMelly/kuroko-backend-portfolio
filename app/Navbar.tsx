"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["Home", "/#home"],
  ["About", "/about"],
  ["Project", "/projects"],
  ["Engineering", "/#engineering"],
  ["Contact", "/contact"],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Main navigation">
        <Link className="brand" href="/#home" aria-label="Kuroko Joy home">
          <Image
            className="brand-image"
            src="/logo.jpg"
            alt=""
            width={36}
            height={36}
            priority
          />
          <span className="brand-name">Kuroko Joy</span>
        </Link>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X size={21} aria-hidden="true" />
          ) : (
            <Menu size={21} aria-hidden="true" />
          )}
        </button>

        <div
          className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}
          id="primary-navigation"
        >
          {links.map(([label, href]) => {
            const isActive =
              (label === "About" && pathname === "/about") ||
              (label === "Project" && pathname === "/projects") ||
              (label === "Engineering" && pathname === "/engineering") ||
              (label === "Contact" && pathname === "/contact") ||
              (label === "Home" && pathname === "/");

            return (
              <Link
                key={label}
                className={`nav-link${isActive ? " active" : ""}`}
                href={href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            );
          })}
          <Link
            className="nav-talk-link"
            href="/contact"
            onClick={() => setMenuOpen(false)}
          >
            Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <Link className="talk-button" href="/contact">
          Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </nav>
    </header>
  );
}
