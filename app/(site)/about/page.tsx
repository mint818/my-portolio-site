import PageHeader from "@/components/PageHeader";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="about me"
        subtitle="AI research, product management, and data science at the University of Washington."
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
          <p
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "17px",
              color: "#440066",
              lineHeight: 1.5,
              margin: "0 0 12px",
            }}
          >
            I&apos;m Minnah Tanzeen, a data science student at the University
            of Washington with experience spanning AI research, product
            management, and data science, with a focus on building responsible
            AI-powered products.
          </p>
          <p
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "17px",
              color: "#440066",
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            Across internships at Datadog, Pinterest, and Blizzard, I&apos;ve
            worked on AI-assisted workflows, large-scale data systems, and
            products used by both technical and non-technical teams. Alongside
            industry experience, my research explores how generative AI systems
            behave in complex social contexts and how we can evaluate them for
            bias, reliability, and real-world impact.
          </p>
        </div>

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
              color: "#9900cc",
              display: "block",
              marginBottom: "8px",
            }}
          >
            what i care about
          </span>
          <p
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "16px",
              color: "#440066",
              lineHeight: 1.5,
              margin: "0 0 12px",
            }}
          >
            Making complex information easier to discover, understand, and act
            on without sacrificing fairness, transparency, or user trust.
            I&apos;m especially interested in how AI can help people navigate
            large collections of information, support better decision-making,
            and remain accountable in high-stakes domains.
          </p>
          <p
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "16px",
              color: "#440066",
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            My interests are particularly centered around technology in music,
            education, journalism, and other public-interest spaces where
            thoughtful product design and responsible AI can help people access
            information, learn, and connect with ideas in meaningful ways.
          </p>
        </div>

        <div
          style={{
            background: "white",
            border: "3px solid #ff66bb",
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
            skills
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {[
              "Product Management",
              "AI",
              "Python",
              "AI Ethics",
              "Data Science",
            ].map((skill) => (
              <span
                key={skill}
                style={{
                  background: "#ff3399",
                  color: "white",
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
    </>
  );
}
