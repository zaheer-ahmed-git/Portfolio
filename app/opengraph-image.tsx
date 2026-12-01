import { ImageResponse } from "next/og";

export const alt = "Zaheer Ahmed | AI Engineer (LLM, RAG, Agentic AI)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#000000",
          color: "#F5F5F5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700 }}>Zaheer Ahmed</div>
        <div style={{ fontSize: 38, marginTop: 24, color: "#9CA3AF" }}>
          AI Engineer: LLMs, RAG and Agentic AI
        </div>
        <div style={{ fontSize: 30, marginTop: 40, color: "#6B7280" }}>
          Explainable AI research · EILCO / ULCO · Calais, France
        </div>
      </div>
    ),
    { ...size }
  );
}
