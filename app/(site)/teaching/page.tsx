import PageHeader from "@/components/PageHeader";

const bodyStyle = {
  fontFamily: "'VT323', monospace",
  fontSize: "16px",
  color: "#440066",
  lineHeight: 1.5,
  margin: "0 0 12px",
} as const;

export default function TeachingPage() {
  return (
    <>
      <PageHeader
        title="teaching"
        subtitle="Courses, mentorship, and education work."
      />

      <div style={{ background: "#ffe6f5", padding: "0 10px 10px" }}>
        <div
          style={{
            background: "white",
            border: "3px solid #ff66bb",
            padding: "12px",
            marginBottom: "8px",
          }}
        >
          <span
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "7px",
              color: "#660099",
              display: "block",
              marginBottom: "6px",
            }}
          >
            teaching assistant
          </span>
          <span
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "18px",
              color: "#ff3399",
              display: "block",
              marginBottom: "2px",
            }}
          >
            INFO 103: Social Media, Ethics, and Automation
          </span>
          <span
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "14px",
              color: "#9900cc",
              display: "block",
              marginBottom: "10px",
            }}
          >
            University of Washington
          </span>

          <p style={bodyStyle}>
            One of the most rewarding experiences I&apos;ve had at UW was serving
            as a Teaching Assistant for INFO 103: Social Media, Ethics, and
            Automation.
          </p>
          <p style={bodyStyle}>
            Each week, I worked with students from a wide range of academic
            backgrounds, many of whom had little prior technical experience. I
            led lab sections, held office hours, and helped students work through
            projects involving Python, sentiment analysis, automation, and data
            analysis while exploring topics like algorithmic bias,
            misinformation, privacy, and the ethical implications of emerging
            technologies.
          </p>
          <p style={{ ...bodyStyle, margin: 0 }}>
            What I enjoyed most was helping students move beyond viewing
            technology as purely technical. Many of our discussions focused on how
            algorithms and online platforms shape the information people
            encounter, the communities they participate in, and the decisions
            they make. Those conversations reinforced my own interest in
            responsible AI, information ecosystems, and building technology that
            people can trust.
          </p>
        </div>

        <div
          style={{
            background: "#ffccee",
            border: "3px solid #ff00ff",
            padding: "12px",
          }}
        >
          <span
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "7px",
              color: "#9900cc",
              display: "block",
              marginBottom: "8px",
            }}
          >
            course textbook
          </span>
          <p
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "16px",
              color: "#660099",
              margin: "0 0 10px",
              lineHeight: 1.4,
            }}
          >
            Written by Professor Kyle Thayer
          </p>
          <a
            href="https://social-media-ethics-automation.github.io/book/bsky/intro.html"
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
              marginBottom: "12px",
            }}
          >
            open course textbook →
          </a>
          <iframe
            src="https://social-media-ethics-automation.github.io/book/bsky/intro.html"
            title="INFO 103 course textbook by Kyle Thayer"
            style={{
              width: "100%",
              height: "500px",
              border: "3px solid #ff66bb",
              background: "white",
            }}
          />
        </div>
      </div>
    </>
  );
}
