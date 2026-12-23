"use client";

import { useEffect, useState } from "react";
import Logo from "../logo";

const navItems = [
  { label: "About", href: "#about", id: "about" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#work", id: "work" },
  { label: "Certifications", href: "#certifications", id: "certifications" },
  { label: "Achievements", href: "#achievements", id: "achievements" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      const scrollPos = window.scrollY + 120;
      let current = "";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`navbar fixed inset-x-0 top-0 z-50 transition-all duration-300 bg-cream/95 backdrop-blur-md ${
        scrolled
          ? "shadow-sm shadow-primary/10 border-b border-mistGray"
          : "border-b border-mistGray/50"
      }`}
    >
      <nav
        className="container h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        <Logo />

        <ul className="hidden md:flex items-center gap-8 text-sm font-medium" role="list">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                className={`nl group/roll transition-colors duration-200 ${
                  activeSection === item.id
                    ? "on text-primary"
                    : "text-primary/75 hover:text-primary"
                }`}
              >
                <span className="text-roll">
                  <span>{item.label}</span>
                  <span aria-hidden="true">{item.label}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="group/roll hidden md:inline-flex items-center gap-2 shimmer bg-primary text-cream text-sm font-medium px-5 py-2 rounded-full hover:bg-black transition-colors"
          >
            <span className="text-roll">
              <span>Hire me</span>
              <span aria-hidden="true">Hire me</span>
            </span>
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full border border-primary/25 text-primary hover:bg-softGray transition-colors cursor-pointer"
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            {!menuOpen ? (
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            ) : (
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-cream border-t border-mistGray">
          <ul className="flex flex-col px-6 py-5 gap-4 text-sm font-medium" role="list">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block transition-colors ${
                    activeSection === item.id
                      ? "text-primary font-semibold"
                      : "text-primary/80 hover:text-primary"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2 border-t border-mistGray">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 shimmer bg-primary text-cream font-medium text-sm px-5 py-2.5 rounded-full"
              >
                Hire me →
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
