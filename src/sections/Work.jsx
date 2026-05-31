import React from "react";
import { RiBracesFill, RiExternalLinkLine } from "react-icons/ri";
import SectionTitle from "../components/SectionTitle";
import projects from "../data/projects";

function StatusBadge({ status, color }) {
  const labels = {
    dev: "⚡ In Development",
    soon: "Coming Soon",
    live: "Live",
  };
  return (
    <div
      style={{
        position: "absolute",
        top: 16,
        right: 16,
        background: `${color}22`,
        border: `1px solid ${color}44`,
        borderRadius: 100,
        padding: "4px 12px",
        fontSize: 11,
        fontWeight: 600,
        color: color,
      }}
    >
      {labels[status] || status}
    </div>
  );
}

function Work() {
  return (
    <section
      id="work"
      style={{ padding: "100px 5%", background: "var(--bg2)" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionTitle
          label="Portfolio"
          title="My Work"
          subtitle="Real products built from scratch. More projects coming soon."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
            gap: 24,
          }}
        >
          {projects.map((project, index) => (
            <div
              key={index}
              style={{
                background: "var(--card-bg)",
                border: "1px solid var(--border)",
                borderRadius: 24,
                overflow: "hidden",
                transition: "all var(--transition)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--yellow)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div
                style={{
                  height: 200,
                  background:
                    "linear-gradient(135deg, var(--bg3) 0%, var(--bg2) 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  borderBottom: "1px solid var(--border)",
                  overflow: "hidden",
                }}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <RiBracesFill
                    style={{
                      fontSize: 60,
                      color: project.accentColor,
                      opacity: 0.25,
                    }}
                  />
                )}
                <StatusBadge
                  status={project.status}
                  color={project.accentColor}
                />
              </div>

              <div style={{ padding: 28 }}>
                <p
                  style={{
                    color: "var(--text3)",
                    fontSize: 12,
                    fontWeight: 500,
                    marginBottom: 8,
                  }}
                >
                  {project.tag}
                </p>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 22,
                    fontWeight: 700,
                    color: "var(--text)",
                    marginBottom: 12,
                  }}
                >
                  {project.name}
                </h3>
                <p
                  style={{
                    color: "var(--text2)",
                    fontSize: 14,
                    lineHeight: 1.7,
                    marginBottom: 20,
                    fontWeight: 300,
                  }}
                >
                  {project.description}
                </p>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 8,
                    marginBottom: project.link ? 20 : 0,
                  }}
                >
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        background: "var(--bg2)",
                        border: "1px solid var(--border2)",
                        borderRadius: 100,
                        padding: "4px 12px",
                        fontSize: 11,
                        fontWeight: 500,
                        color: "var(--text2)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      color: "var(--yellow)",
                      fontSize: 13,
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    View Live <RiExternalLinkLine />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Work;
