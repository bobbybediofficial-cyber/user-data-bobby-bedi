"use client";

import { useEffect } from "react";
import { siteConfig } from "@/content/site";

export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ background: "#fbf8f2", color: "#0b1f3a", fontFamily: '"Avenir Next", Avenir, "Segoe UI", Helvetica, Arial, sans-serif', margin: 0 }}>
        <title>Application Error | {siteConfig.name}</title>
        <main style={{ alignItems: "center", display: "flex", minHeight: "100vh", padding: "2rem" }}>
          <div style={{ margin: "0 auto", maxWidth: "44rem", width: "100%" }}>
            <p style={{ color: "#b7352f", fontSize: ".75rem", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase" }}>Application interruption</p>
            <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: "-.055em", lineHeight: .98, margin: "1rem 0 0" }}>{siteConfig.name} needs a fresh start.</h1>
            <p style={{ color: "#687386", fontSize: "1.125rem", lineHeight: 1.7, margin: "1.5rem 0 0", maxWidth: "36rem" }}>The application shell could not be displayed. Retry the request to restore the catalog.</p>
            <button onClick={retry} style={{ background: "#ee6257", border: "1px solid #ee6257", borderRadius: ".75rem", color: "white", cursor: "pointer", font: "inherit", fontWeight: 700, marginTop: "2rem", minHeight: "3rem", padding: ".75rem 1.5rem" }} type="button">Try again</button>
          </div>
        </main>
      </body>
    </html>
  );
}
