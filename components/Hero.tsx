"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <div id="home" style={{
      background: '#ffe6f5',
      padding: '10px',
    }}>
      <div style={{
        background: 'white',
        border: '4px solid #cc00ff',
        padding: '12px',
        marginBottom: '10px',
        position: 'relative',
      }}>
        {/* decorative top */}
        <div style={{
          position: 'absolute',
          top: '-11px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#ff99cc',
          padding: '0 8px',
          color: '#cc00ff',
          fontSize: '13px',
          whiteSpace: 'nowrap',
          fontFamily: "'VT323', monospace",
        }}>
          ✦ ✦ ✦
        </div>

        <span style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: '11px',
          color: '#9900cc',
          display: 'block',
          marginBottom: '5px',
          textShadow: '2px 2px #ffccee',
        }}>
          minnah tanzeen
        </span>

        <span style={{
          fontFamily: "'VT323', monospace",
          fontSize: '20px',
          color: '#660099',
          display: 'block',
          marginBottom: '5px',
        }}>
          AI + Data Science + Product Research
        </span>

        <span style={{
          fontFamily: "'VT323', monospace",
          fontSize: '16px',
          color: '#440066',
          lineHeight: 1.4,
          display: 'block',
        }}>
          I build and evaluate AI-powered workflows that make complex information easier to discover, understand, and use responsibly.
        </span>

        <div style={{ display: 'flex', gap: '6px', marginTop: '10px', flexWrap: 'wrap' }}>
          {[
            { label: 'resume.pdf', href: '/resume.pdf', alt: false, external: true },
            { label: 'github', href: 'https://github.com/mint818', alt: true, external: true },
            { label: 'linkedin', href: 'https://linkedin.com/in/minnah-tanzeen', alt: true, external: true },
            { label: 'projects ↓', href: '/projects', alt: false, external: false },
          ].map((btn) => (
            btn.external ? (
              <a
                key={btn.label}
                href={btn.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: btn.alt ? '#ff3399' : '#cc00ff',
                  color: '#ffff00',
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: '6px',
                  border: 'none',
                  padding: '6px 10px',
                  borderBottom: `3px solid ${btn.alt ? '#990033' : '#660099'}`,
                  borderRight: `3px solid ${btn.alt ? '#990033' : '#660099'}`,
                  cursor: 'pointer',
                  textDecoration: 'none',
                  display: 'inline-block',
                }}
              >
                {btn.label}
              </a>
            ) : (
              <Link
                key={btn.label}
                href={btn.href}
                style={{
                  background: btn.alt ? '#ff3399' : '#cc00ff',
                  color: '#ffff00',
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: '6px',
                  border: 'none',
                  padding: '6px 10px',
                  borderBottom: `3px solid ${btn.alt ? '#990033' : '#660099'}`,
                  borderRight: `3px solid ${btn.alt ? '#990033' : '#660099'}`,
                  cursor: 'pointer',
                  textDecoration: 'none',
                  display: 'inline-block',
                }}
              >
                {btn.label}
              </Link>
            )
          ))}
        </div>
      </div>
    </div>
  );
}
