import React from "react";
import {
  RiWhatsappLine,
  RiMailLine,
  RiTwitterXLine,
  RiInstagramLine,
  RiArrowRightUpLine,
} from "react-icons/ri";
import SectionTitle from "../components/SectionTitle";
import {
  WHATSAPP_BASE,
  WHATSAPP_CTA,
  EMAIL,
  TWITTER,
  INSTAGRAM,
  GMAIL_LINK,
} from "../constants/links";

const CONTACT_ITEMS = [
  {
    icon: <RiWhatsappLine />,
    label: "WhatsApp",
    value: "+234 707 011 6131",
    href: WHATSAPP_BASE,
    color: "#25D366",
  },
  {
    icon: <RiMailLine />,
    label: "Email",
    value: EMAIL,
    href: GMAIL_LINK,
    color: "var(--yellow)",
  },
  {
    icon: <RiTwitterXLine />,
    label: "Twitter / X",
    value: "@devmidex",
    href: TWITTER,
    color: "var(--yellow)",
  },
  {
    icon: <RiInstagramLine />,
    label: "Instagram",
    value: "@devmidex",
    href: INSTAGRAM,
    color: "var(--yellow)",
  },
];

function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "100px 5%",
        background: "var(--bg2)",
        borderTop: "1px solid var(--border)",
      }}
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
              label="Contact"
              title={
                <>
                  Let's Build
                  <br />
                  Something Great
                </>
              }
            />
            <p
              style={{
                color: "var(--text2)",
                fontSize: 16,
                lineHeight: 1.8,
                marginBottom: 40,
                fontWeight: 300,
              }}
            >
              Have a project in mind? Want to discuss your idea? Or just want to
              say hi? I'm always open to conversations. Reach out via WhatsApp
              for the fastest response.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {CONTACT_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    background: "var(--card-bg)",
                    border: "1px solid var(--border)",
                    borderRadius: 16,
                    padding: "16px 20px",
                    textDecoration: "none",
                    transition: "border-color var(--transition)",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor = "var(--yellow)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor = "var(--border)")
                  }
                >
                  <span style={{ fontSize: 22, color: item.color }}>
                    {item.icon}
                  </span>
                  <div style={{ flex: 1 }}>
                    <p
                      style={{
                        fontSize: 11,
                        color: "var(--text3)",
                        fontWeight: 500,
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        marginBottom: 2,
                      }}
                    >
                      {item.label}
                    </p>
                    <p
                      style={{
                        fontSize: 14,
                        color: "var(--text)",
                        fontWeight: 500,
                      }}
                    >
                      {item.value}
                    </p>
                  </div>
                  <RiArrowRightUpLine
                    style={{ color: "var(--text3)", fontSize: 16 }}
                  />
                </a>
              ))}
            </div>
          </div>

          <div
            style={{
              background: "var(--yellow)",
              borderRadius: 24,
              padding: 48,
              textAlign: "center",
            }}
          >
            <RiWhatsappLine
              style={{ fontSize: 56, color: "#000", marginBottom: 20 }}
            />
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 28,
                fontWeight: 800,
                color: "#000",
                marginBottom: 12,
                lineHeight: 1.2,
              }}
            >
              Fastest way to reach me
            </h3>
            <p
              style={{
                color: "rgba(0,0,0,0.6)",
                fontSize: 15,
                marginBottom: 32,
                fontWeight: 300,
              }}
            >
              Send me a WhatsApp message and I'll respond within a few hours.
              Let's talk about your project.
            </p>
            <a
              href={WHATSAPP_CTA}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: "#000",
                color: "#FFC200",
                borderRadius: 100,
                padding: "16px 36px",
                fontSize: 16,
                fontWeight: 700,
                textDecoration: "none",
                fontFamily: "var(--font-display)",
                transition: "opacity var(--transition)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              <RiWhatsappLine /> Message Me Now
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact > div > div { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}

export default Contact;
