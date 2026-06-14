import PageHeader from "@/components/PageHeader";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="contact"
        subtitle="Let's connect! I'm open to research, PM, and data science opportunities."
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
          {[
            {
              label: "email",
              value: "mtanzeen@uw.edu",
              href: "mailto:mtanzeen@uw.edu",
            },
            {
              label: "linkedin",
              value: "linkedin.com/in/minnah-tanzeen",
              href: "https://linkedin.com/in/minnah-tanzeen",
            },
            {
              label: "github",
              value: "github.com/mint818",
              href: "https://github.com/mint818",
            },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                borderBottom: "1px dashed #ff99cc",
                padding: "8px 0",
              }}
            >
              <span
                style={{
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: "6px",
                  color: "#9900cc",
                  display: "block",
                  marginBottom: "4px",
                }}
              >
                {item.label}
              </span>
              <a
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                style={{
                  fontFamily: "'VT323', monospace",
                  fontSize: "17px",
                  color: "#660099",
                  textDecoration: "underline",
                }}
              >
                {item.value}
              </a>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
