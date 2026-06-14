export default function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div
      style={{
        background: "#ffe6f5",
        padding: "10px",
      }}
    >
      <div
        style={{
          background: "white",
          border: "4px solid #cc00ff",
          padding: "12px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-11px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "#ff99cc",
            padding: "0 8px",
            color: "#cc00ff",
            fontSize: "13px",
            whiteSpace: "nowrap",
            fontFamily: "'VT323', monospace",
          }}
        >
          ✦ ✦ ✦
        </div>

        <span
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "11px",
            color: "#9900cc",
            display: "block",
            marginBottom: subtitle ? "5px" : 0,
            textShadow: "2px 2px #ffccee",
          }}
        >
          {title}
        </span>

        {subtitle && (
          <span
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "18px",
              color: "#660099",
              display: "block",
              lineHeight: 1.4,
            }}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
