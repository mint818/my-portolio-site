"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "home", href: "/" },
  { label: "about me", href: "/about" },
  { label: "projects", href: "/projects" },
  { label: "teaching", href: "/teaching" },
  { label: "contact", href: "/contact" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav
      style={{
        background: "#9900cc",
        display: "flex",
        borderBottom: "3px solid #ff00ff",
        position: "relative",
        zIndex: 1,
        flexWrap: "wrap",
      }}
    >
      {navItems.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            style={{
              color: isActive ? "white" : "#ffff00",
              background: isActive ? "#ff00ff" : "transparent",
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "7px",
              padding: "8px 13px",
              borderRight: "2px solid #ff00ff",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = "#ff00ff";
                e.currentTarget.style.color = "white";
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#ffff00";
              }
            }}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
