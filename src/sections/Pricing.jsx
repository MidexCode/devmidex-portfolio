import React from "react";
import { RiCheckLine, RiWhatsappLine, RiTimeLine } from "react-icons/ri";
import SectionTitle from "../components/SectionTitle";
import pricingData from "../data/pricing";
import { WHATSAPP_CTA } from "../constants/links";

function PricingCard({ plan }) {
  const isPopular = plan.popular;

  return (
    <div
      style={{
        background: isPopular ? "var(--yellow)" : "var(--card-bg)",
        border: isPopular ? "none" : "1px solid var(--border)",
        borderRadius: 24,
        padding: 28,
        position: "relative",
        transition: "transform var(--transition)",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "translateY(-4px)")
      }
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      {isPopular && (
        <div
          style={{
            position: "absolute",
            top: -12,
            left: "50%",
            transform: "translateX(-50%)",
            background: "#000",
            color: "#FFC200",
            borderRadius: 100,
            padding: "4px 16px",
            fontSize: 11,
            fontWeight: 700,
            whiteSpace: "nowrap",
          }}
        >
          🔥 POPULAR
        </div>
      )}

      <p style={{ fontSize: 22, marginBottom: 4 }}>{plan.emoji}</p>
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 18,
          fontWeight: 700,
          color: isPopular ? "#000" : "var(--text)",
          marginBottom: 16,
        }}
      >
        {plan.name}
      </h3>

      <div style={{ marginBottom: 24 }}>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 26,
            fontWeight: 800,
            color: isPopular ? "#000" : "var(--yellow)",
          }}
        >
          {plan.priceFrom}
        </span>
        <span
          style={{
            color: isPopular ? "rgba(0,0,0,0.5)" : "var(--text2)",
            fontSize: 14,
          }}
        >
          {" "}
          – {plan.priceTo}
        </span>
      </div>

      <div style={{ marginBottom: 28 }}>
        {plan.features.map((feature) => (
          <div
            key={feature}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
              marginBottom: 10,
            }}
          >
            <RiCheckLine
              style={{
                color: isPopular ? "#000" : "var(--yellow)",
                fontSize: 16,
                marginTop: 2,
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: 13,
                color: isPopular ? "rgba(0,0,0,0.75)" : "var(--text2)",
                fontWeight: 300,
              }}
            >
              {feature}
            </span>
          </div>
        ))}
      </div>

      <a
        href={WHATSAPP_CTA}
        target="_blank"
        rel="noreferrer"
        style={{
          display: "block",
          textAlign: "center",
          background: isPopular ? "#000" : "var(--yellow)",
          color: isPopular ? "#FFC200" : "#000",
          borderRadius: 100,
          padding: "12px 20px",
          fontSize: 14,
          fontWeight: 700,
          textDecoration: "none",
          fontFamily: "var(--font-display)",
          transition: "opacity var(--transition)",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
      >
        {plan.cta}
      </a>
    </div>
  );
}

function Pricing() {
  return (
    <section id="pricing" style={{ padding: "100px 5%" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionTitle
          label="Pricing"
          title="Transparent Pricing"
          subtitle="No hidden fees. No surprises. Just honest prices for quality work."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 20,
            marginBottom: 40,
          }}
        >
          {pricingData.map((plan, index) => (
            <PricingCard key={index} plan={plan} />
          ))}
        </div>

        <div
          style={{
            padding: 28,
            background: "var(--bg2)",
            border: "1px solid var(--border)",
            borderRadius: 16,
            display: "flex",
            alignItems: "center",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: 1 }}>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 17,
                color: "var(--text)",
                marginBottom: 4,
              }}
            >
              Need something custom?
            </p>
            <p style={{ color: "var(--text2)", fontSize: 14, fontWeight: 300 }}>
              Every project is different. Let's talk and I'll give you a quote
              that fits your exact needs and budget.
            </p>
          </div>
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
              whiteSpace: "nowrap",
            }}
          >
            <RiWhatsappLine /> Get Custom Quote
          </a>
        </div>

        {/* Project Timeline Notice */}
        <div
          style={{
            marginTop: 20,
            padding: 24,
            background: "var(--bg2)",
            border: "1px solid var(--border)",
            borderRadius: 16,
            display: "flex",
            alignItems: "flex-start",
            gap: 16,
          }}
        >
          {/* Icon */}
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 8,
              background: "var(--tag-bg)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              fontSize: 20,
            }}
          >
            <RiTimeLine style={{ color: "var(--yellow)", fontSize: 20 }} />
          </div>

          <div>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 15,
                color: "var(--text)",
                marginBottom: 6,
              }}
            >
              Project Timeline
            </p>
            <p
              style={{
                color: "var(--text2)",
                fontSize: 13,
                fontWeight: 300,
                lineHeight: 1.7,
              }}
            >
              Project timelines begin once all required content has been
              received — including your logo, text, images, product information,
              and any other necessary materials. Delays in providing these
              materials may affect the estimated delivery date.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
