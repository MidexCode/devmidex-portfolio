import React from "react";
import {
  RiWhatsappLine,
  RiTwitterXLine,
  RiInstagramLine,
  RiMailLine,
  RiArrowDownLine,
  RiMapPinLine,
} from "react-icons/ri";
import {
  WHATSAPP_CTA,
  EMAIL,
  TWITTER,
  INSTAGRAM,
  GMAIL_LINK,
} from "../constants/links";

const SOCIAL_LINKS = [
  { icon: <RiTwitterXLine />, href: TWITTER, label: "Twitter" },
  { icon: <RiInstagramLine />, href: INSTAGRAM, label: "Instagram" },
  { icon: <RiMailLine />, href: GMAIL_LINK, label: "Email" },
];

function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "120px 5% 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          backgroundImage:
            "radial-gradient(circle at 1px 1px, var(--border) 1px, transparent 0)",
          backgroundSize: "40px 40px",
          opacity: 0.6,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "-10%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,194,0,0.08) 0%, transparent 70%)",
          zIndex: 0,
        }}
      />

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          width: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: 60,
            alignItems: "center",
          }}
        >
          <div>
            <div
              className="animate-fade-up"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "var(--tag-bg)",
                border: "1px solid var(--border2)",
                borderRadius: 100,
                padding: "6px 16px",
                marginBottom: 28,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#22c55e",
                  animation: "pulse 2s infinite",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  color: "var(--tag-text)",
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                Available for projects
              </span>
            </div>

            <h1
              className="animate-fade-up delay-1"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(32px, 8vw, 80px)",
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: "var(--text)",
                marginBottom: 12,
              }}
            >
              Oyeleke
              <br />
              <span style={{ color: "var(--yellow)" }}>Toluwanimi</span>
              <br />
              Praise
            </h1>

            <p
              className="animate-fade-up delay-2"
              style={{
                color: "var(--text2)",
                fontSize: "clamp(16px, 2vw, 19px)",
                maxWidth: 520,
                lineHeight: 1.7,
                marginBottom: 8,
                fontWeight: 300,
              }}
            >
              I'm a Nigerian developer passionate about building digital
              products that solve real problems.
            </p>
            <p
              className="animate-fade-up delay-2"
              style={{
                color: "var(--tag-text)",
                fontSize: 14,
                fontWeight: 500,
                marginBottom: 40,
                fontStyle: "italic",
              }}
            >
              A student who builds real products for the Nigerian market.
            </p>

            <div
              className="animate-fade-up delay-3"
              style={{ display: "flex", gap: 14, flexWrap: "wrap" }}
            >
              <a
                href={WHATSAPP_CTA}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "var(--yellow)",
                  color: "#000",
                  borderRadius: 100,
                  padding: "14px 28px",
                  fontSize: 15,
                  fontWeight: 700,
                  textDecoration: "none",
                  fontFamily: "var(--font-display)",
                  transition: "transform var(--transition)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-2px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <RiWhatsappLine style={{ fontSize: 20 }} />
                Let's Work Together
              </a>

              <a
                href="#work"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  border: "1px solid var(--border2)",
                  borderRadius: 100,
                  padding: "14px 28px",
                  color: "var(--text)",
                  fontSize: 15,
                  fontWeight: 500,
                  textDecoration: "none",
                  fontFamily: "var(--font-display)",
                  transition: "border-color var(--transition)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "var(--yellow)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "var(--border2)")
                }
              >
                See My Work <RiArrowDownLine />
              </a>
            </div>

            <div
              className="animate-fade-up delay-4"
              style={{ display: "flex", gap: 16, marginTop: 40 }}
            >
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    border: "1px solid var(--border2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--text2)",
                    fontSize: 18,
                    textDecoration: "none",
                    transition: "all var(--transition)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--yellow)";
                    e.currentTarget.style.color = "var(--yellow)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--border2)";
                    e.currentTarget.style.color = "var(--text2)";
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div
            className="animate-fade-up delay-2 hero-photo"
            style={{ position: "relative" }}
          >
            <div
              style={{
                width: 340,
                height: 420,
                borderRadius: 24,
                overflow: "hidden",
                position: "relative",
                border: "1px solid var(--border2)",
              }}
            >
              <img
                src="/me.jpg"
                alt="Oyeleke Toluwanimi Praise"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "grayscale(15%)",
                }}
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.parentElement.style.background = "var(--bg3)";
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: 4,
                  background: "var(--yellow)",
                }}
              />
            </div>

            <div
              style={{
                position: "absolute",
                bottom: -20,
                left: -20,
                background: "var(--yellow)",
                borderRadius: 8,
                padding: "12px 20px",
                boxShadow: "0 8px 32px rgba(255,194,0,0.3)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: 22,
                  color: "#000",
                  lineHeight: 1,
                }}
              >
                2+
              </div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: "rgba(0,0,0,0.65)",
                  marginTop: 2,
                }}
              >
                Years Coding
              </div>
            </div>

            <div
              style={{
                position: "absolute",
                top: 20,
                right: -20,
                background: "var(--card-bg)",
                border: "1px solid var(--border2)",
                borderRadius: 100,
                padding: "8px 14px",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <RiMapPinLine style={{ color: "var(--yellow)", fontSize: 14 }} />
              <span
                style={{ fontSize: 12, fontWeight: 500, color: "var(--text)" }}
              >
                Lagos, Nigeria
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
  @media (max-width: 1024px) {
    .hero-photo { display: none !important; }
  }
`}</style>
    </section>
  );
}

export default Hero;
