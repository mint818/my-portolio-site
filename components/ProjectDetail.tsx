import Link from "next/link";
import type { Project } from "@/data/projects";

const bodyStyle = {
  fontFamily: "'VT323', monospace",
  fontSize: "16px",
  color: "#440066",
  lineHeight: 1.5,
  margin: "0 0 10px",
} as const;

const headingStyle = {
  fontFamily: "'Press Start 2P', monospace",
  fontSize: "7px",
  color: "#9900cc",
  display: "block",
  marginBottom: "8px",
} as const;

function renderSectionContent(section: Project["sections"][number]) {
  const paragraphs = section.paragraphs ?? [];
  const bullets = section.bullets;

  if (!bullets?.length) {
    return paragraphs.map((p, i) => (
      <p key={i} style={bodyStyle}>
        {p}
      </p>
    ));
  }

  let before: string[];
  let after: string[];

  if (section.heading === "Building the Dataset") {
    before = paragraphs.slice(0, 1);
    after = paragraphs.slice(1);
  } else if (section.heading === "NLP and Language Analysis") {
    before = paragraphs.slice(0, 3);
    after = paragraphs.slice(3);
  } else if (section.heading === "Auditing Language Models") {
    before = paragraphs.slice(0, 5);
    after = paragraphs.slice(5);
  } else {
    before = paragraphs;
    after = [];
  }

  return (
    <>
      {before.map((p, i) => (
        <p key={`before-${i}`} style={bodyStyle}>
          {p}
        </p>
      ))}
      <ul
        style={{
          fontFamily: "'VT323', monospace",
          fontSize: "16px",
          color: "#440066",
          lineHeight: 1.5,
          margin: "0 0 10px",
          paddingLeft: "20px",
        }}
      >
        {bullets.map((item) => (
          <li key={item} style={{ marginBottom: "4px" }}>
            {item}
          </li>
        ))}
      </ul>
      {after.map((p, i) => (
        <p key={`after-${i}`} style={bodyStyle}>
          {p}
        </p>
      ))}
    </>
  );
}

export default function ProjectDetail({ project }: { project: Project }) {
  return (
    <div style={{ background: "#ffe6f5", padding: "0 10px 10px" }}>
      <Link
        href="/projects"
        style={{
          fontFamily: "'VT323', monospace",
          fontSize: "15px",
          color: "#9900cc",
          textDecoration: "none",
          display: "inline-block",
          marginBottom: "8px",
        }}
      >
        ← back to projects
      </Link>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "6px",
          marginBottom: "8px",
        }}
      >
        {project.tags.map((tag) => (
          <span
            key={tag}
            style={{
              background: "#ff3399",
              color: "white",
              fontSize: "12px",
              padding: "2px 8px",
              fontFamily: "'VT323', monospace",
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {(project.websiteUrl || project.paperPdf) && (
        <div
          style={{
            background: "#ffccee",
            border: "3px solid #ff00ff",
            padding: "12px",
            marginBottom: "8px",
          }}
        >
          <span style={{ ...headingStyle, marginBottom: "10px" }}>
            project resources
          </span>

          {project.websiteUrl && (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "block",
                background: "#cc00ff",
                color: "#ffff00",
                fontFamily: "'Press Start 2P', monospace",
                fontSize: "7px",
                padding: "12px 14px",
                borderBottom: "3px solid #660099",
                borderRight: "3px solid #660099",
                textDecoration: "none",
                textAlign: "center",
                marginBottom: project.paperPdf ? "12px" : 0,
              }}
            >
              visit project website →
            </a>
          )}

          {project.paperPdf && (
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "8px",
                  marginBottom: "8px",
                }}
              >
                <span
                  style={{
                    fontFamily: "'VT323', monospace",
                    fontSize: "18px",
                    color: "#660099",
                  }}
                >
                  research paper
                </span>
                <a
                  href={project.paperPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "'VT323', monospace",
                    fontSize: "15px",
                    color: "#ff3399",
                    textDecoration: "underline",
                  }}
                >
                  open / download pdf
                </a>
              </div>
              <iframe
                src={project.paperPdf}
                title="Research paper"
                style={{
                  width: "100%",
                  height: "600px",
                  border: "3px solid #ff66bb",
                  background: "white",
                }}
              />
            </div>
          )}
        </div>
      )}

      {project.sections.map((section) => (
        <div
          key={section.heading}
          style={{
            background: "white",
            border: "3px solid #ff66bb",
            padding: "12px",
            marginBottom: "8px",
          }}
        >
          <span style={headingStyle}>{section.heading.toLowerCase()}</span>
          {renderSectionContent(section)}
        </div>
      ))}

      <div
        style={{
          background: "white",
          border: "3px solid #ff66bb",
          padding: "12px",
        }}
      >
        <span style={headingStyle}>skills demonstrated</span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {project.skills.map((skill) => (
            <span
              key={skill}
              style={{
                background: "#cc00ff",
                color: "#ffff00",
                fontSize: "13px",
                padding: "2px 8px",
                fontFamily: "'VT323', monospace",
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
