import Nav from "@/components/Nav";
import Sidebar from "@/components/Sidebar";

export default function PageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main
      style={{
        background: "#ff99cc",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage: "radial-gradient(#ff77bb 1px, transparent 1px)",
          backgroundSize: "16px 16px",
          opacity: 0.35,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minHeight: "100vh",
        }}
      >
        <Nav />

        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "stretch",
          }}
        >
          <Sidebar />

          <div
            style={{
              flex: 1,
              minWidth: 0,
              background: "#ffe6f5",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}
