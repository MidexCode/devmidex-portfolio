import React, { useState, useEffect } from "react";
import {
  RiMoonLine,
  RiSunLine,
  RiMenu3Line,
  RiCloseLine,
  RiWhatsappLine,
} from "react-icons/ri";
import { WHATSAPP_CTA } from "../constants/links";

const NAV_LINKS = ["About", "Services", "Work", "Pricing", "Contact"];

function ThemeToggle({ theme, toggle }) {
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      style={{
        width: 40,
        height: 40,
        borderRadius: "50%",
        border: "1px solid var(--border2)",
        background: "var(--bg2)",
        color: "var(--text)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        fontSize: 18,
        transition: "all var(--transition)",
      }}
    >
      {theme === "dark" ? <RiSunLine /> : <RiMoonLine />}
    </button>
  );
}

function Navbar({ theme, toggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? "var(--nav-bg)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "none",
        transition: "all var(--transition)",
        padding: "0 5%",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
        }}
      >
        <a
          href="#hero"
          style={{
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div style={{ width: 140, height: 40, overflow: "hidden" }}>
            <img
              src="/logo1.png"
              alt="Devmidex Logo"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                objectPosition: "left center",
              }}
            />
          </div>
        </a>

        <div
          style={{ display: "flex", gap: 36, alignItems: "center" }}
          className="desktop-nav"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={{
                color: "var(--text2)",
                textDecoration: "none",
                fontSize: 14,
                fontWeight: 400,
                transition: "color var(--transition)",
              }}
              onMouseEnter={(e) => (e.target.style.color = "var(--yellow)")}
              onMouseLeave={(e) => (e.target.style.color = "var(--text2)")}
            >
              {link}
            </a>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <ThemeToggle theme={theme} toggle={toggleTheme} />

          <a
            href={WHATSAPP_CTA}
            target="_blank"
            rel="noreferrer"
            className="hire-btn"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "var(--yellow)",
              color: "#000",
              border: "none",
              borderRadius: 100,
              padding: "10px 20px",
              fontSize: 13,
              fontWeight: 600,
              textDecoration: "none",
              cursor: "pointer",
              transition: "opacity var(--transition)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            <RiWhatsappLine style={{ fontSize: 16 }} /> Hire Me
          </a>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="hamburger-btn"
            style={{
              background: "none",
              border: "1px solid var(--border2)",
              borderRadius: 8,
              padding: 8,
              cursor: "pointer",
              color: "var(--text)",
              fontSize: 20,
              display: "none",
            }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <RiCloseLine /> : <RiMenu3Line />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          style={{
            background: "var(--bg2)",
            borderTop: "1px solid var(--border)",
            padding: "20px 5%",
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMobileOpen(false)}
              style={{
                display: "block",
                padding: "14px 0",
                color: "var(--text)",
                textDecoration: "none",
                borderBottom: "1px solid var(--border)",
                fontFamily: "var(--font-display)",
                fontSize: 16,
              }}
            >
              {link}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav  { display: none !important; }
          .hire-btn     { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}

export default Navbar;
