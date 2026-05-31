import React from "react";

const NAV_LINKS = ["About", "Services", "Work", "Pricing", "Contact"];

function Footer() {
  return (
    <footer
      style={{
        padding: "32px 5%",
        borderTop: "1px solid var(--border)",
        background: "var(--bg)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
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

        <p style={{ color: "var(--text3)", fontSize: 13 }}>
          © {new Date().getFullYear()} Oyeleke Toluwanimi Praise.
        </p>

        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={{
                color: "var(--text3)",
                textDecoration: "none",
                fontSize: 13,
                transition: "color var(--transition)",
              }}
              onMouseEnter={(e) => (e.target.style.color = "var(--yellow)")}
              onMouseLeave={(e) => (e.target.style.color = "var(--text3)")}
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
