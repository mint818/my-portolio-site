"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "⋆ about me", href: "/about" },
  { label: "⋆ projects", href: "/projects" },
  { label: "⋆ teaching", href: "/teaching" },
  { label: "⋆ contact", href: "/contact" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setBlink((b) => !b), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <aside
      style={{
        background: "#cc44ff",
        borderRight: "3px solid #ff00ff",
        padding: "8px",
        width: "148px",
        flexShrink: 0,
        alignSelf: "stretch",
      }}
    >
      <div
        style={{
          background: "#ffccee",
          border: "3px solid #ff00ff",
          padding: "6px",
          marginBottom: "8px",
        }}
      >
        <span
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "6px",
            color: "#9900cc",
            display: "block",
            marginBottom: "5px",
          }}
        >
          ☆ navigate ☆
        </span>
        {navLinks.map((link) => {
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);

          return (
            <Link
              key={link.label}
              href={link.href}
              style={{
                display: "block",
                fontSize: "15px",
                color: isActive ? "#ff00ff" : "#660099",
                borderBottom: "1px dashed #ff99cc",
                padding: "1px 0",
                textDecoration: "none",
                fontFamily: "'VT323', monospace",
                fontWeight: isActive ? "bold" : "normal",
              }}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      <div
        style={{
          background: "#ffccee",
          border: "3px solid #ff00ff",
          padding: "6px",
          marginBottom: "8px",
        }}
      >
        <span
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "6px",
            color: "#9900cc",
            display: "block",
            marginBottom: "5px",
          }}
        >
          ★ status ★
        </span>
        <div
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "14px",
            color: "#660099",
            lineHeight: 1.7,
          }}
        >
          <span style={{ color: blink ? "#00bb00" : "transparent" }}>●</span>{" "}
          open to work
          <br />
          📍 new york, ny
          <br />
          🎓 uw data sci
        </div>
      </div>

      <div
        style={{
          textAlign: "center",
          color: "#ff00ff",
          fontSize: "13px",
          letterSpacing: "3px",
          padding: "6px 0",
        }}
      >
        ✦ ✦ ✦ ✦ ✦
      </div>
    </aside>
  );
}
