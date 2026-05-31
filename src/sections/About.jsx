import React from "react";
import { RiWhatsappLine, RiMailLine } from "react-icons/ri";
import {
  SiReact,
  SiFirebase,
  SiNodedotjs,
  SiTailwindcss,
  SiJavascript,
  SiExpress,
} from "react-icons/si";
import SectionTitle from "../components/SectionTitle";
import stackData from "../data/stack";
import { WHATSAPP_CTA, EMAIL, GMAIL_LINK } from "../constants/links";

const ICON_MAP = {
  SiReact: <SiReact />,
  SiFirebase: <SiFirebase />,
  SiNodedotjs: <SiNodedotjs />,
  SiExpress: <SiExpress />,
  SiTailwindcss: <SiTailwindcss />,
  SiJavascript: <SiJavascript />,
};

function About() {
  return (
    <section
      id="about"
      style={{ padding: "100px 5%", background: "var(--bg2)" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}
        >
          <div>
            <SectionTitle
              label="About Me"
              title={
                <>
                  The Developer
                  <br />
                  Behind the Code
                </>
              }
            />
            <p
              style={{
                color: "var(--text2)",
                fontSize: 16,
                lineHeight: 1.8,
                marginBottom: 20,
                fontWeight: 300,
              }}
            >
              I'm Toluwanimi, a Nigerian developer passionate about building
              digital products that solve real problems. I specialise in web and
              mobile app development, helping businesses establish a strong
              online presence.
            </p>
            <p
              style={{
                color: "var(--text2)",
                fontSize: 16,
                lineHeight: 1.8,
                marginBottom: 40,
                fontWeight: 300,
              }}
            >
              I started my coding journey in 2023. I'm a student who builds for
              the Nigerian market, and I understand what local businesses need.
            </p>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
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
                  padding: "12px 24px",
                  fontSize: 14,
                  fontWeight: 700,
                  textDecoration: "none",
                  transition: "opacity var(--transition)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                <RiWhatsappLine /> Chat With Me
              </a>
              <a
                href={GMAIL_LINK}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  border: "1px solid var(--border2)",
                  borderRadius: 100,
                  padding: "12px 24px",
                  color: "var(--text)",
                  fontSize: 14,
                  fontWeight: 500,
                  textDecoration: "none",
                  transition: "border-color var(--transition)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "var(--yellow)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "var(--border2)")
                }
              >
                <RiMailLine /> Email Me
              </a>
            </div>
          </div>

          {/* ── Right: Stack Grid ── */}
          <div>
            <p
              style={{
                color: "var(--text2)",
                fontSize: 13,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: 24,
              }}
            >
              Tech Stack
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 12,
              }}
            >
              {stackData.map((item) => (
                <div
                  key={item.label}
                  style={{
                    background: "var(--card-bg)",
                    border: "1px solid var(--border)",
                    borderRadius: 16,
                    padding: "20px 16px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 10,
                    transition: "border-color var(--transition)",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor = "var(--yellow)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor = "var(--border)")
                  }
                >
                  <span style={{ fontSize: 28, color: "var(--yellow)" }}>
                    {ICON_MAP[item.icon]}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: "var(--text2)",
                      textAlign: "center",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about > div > div { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}

export default About;
