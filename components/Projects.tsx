"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { projects } from "@/data/projects";

export default function Projects() {
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setBlink((b) => !b), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="projects" style={{ background: "#ffe6f5", padding: "0 10px 10px" }}>
      <div
        style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: "8px",
          color: "#9900cc",
          background: "#ffccee",
          border: "2px solid #cc00ff",
          padding: "5px 8px",
          marginBottom: "8px",
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}
      >
        <span style={{ opacity: blink ? 1 : 0 }}>★</span>
        featured projects
        <span style={{ opacity: blink ? 1 : 0 }}>★</span>
      </div>

      {projects.map((project) => (
        <Link
          key={project.slug}
          href={`/projects/${project.slug}`}
          style={{
            display: "block",
            background: "white",
            border: "3px solid #ff66bb",
            padding: "9px",
            marginBottom: "7px",
            textDecoration: "none",
            cursor: "pointer",
            transition: "transform 0.1s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#fff5fb";
            e.currentTarget.style.borderColor = "#ff00ff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "white";
            e.currentTarget.style.borderColor = "#ff66bb";
          }}
        >
          <div style={{ marginBottom: "2px" }}>
            {project.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  background: "#ff3399",
                  color: "white",
                  fontSize: "11px",
                  padding: "1px 6px",
                  marginRight: "3px",
                  display: "inline-block",
                  fontFamily: "'VT323', monospace",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <span
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "6px",
              color: "#660099",
              display: "block",
              margin: "5px 0 3px",
              lineHeight: 1.7,
            }}
          >
            {project.title}
          </span>
          <div
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "14px",
              color: "#440066",
              lineHeight: 1.3,
            }}
          >
            {project.desc}
          </div>
          <span
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "13px",
              color: "#ff3399",
              display: "block",
              marginTop: "6px",
            }}
          >
            click to read more →
          </span>
        </Link>
      ))}
    </div>
  );
}
