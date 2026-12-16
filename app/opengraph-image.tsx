import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

// The picture shown when the site link is shared (LinkedIn, WhatsApp, X).
// Built once at build time, in the "marker" theme colours.
export const alt = `${profile.name}: applied ML and NLP`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ink = "#131d2e";
const tags: { text: string; bg: string }[] = [
  { text: "ML and NLP", bg: "#ffd93d" },
  { text: "Team lead", bg: "#ff9fc6" },
  { text: "Fine-tuning", bg: "#86e0a3" },
  { text: "Vector search", bg: "#8fc9ff" },
  { text: "AI agents", bg: "#ffd93d" },
];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#eef1f5",
          color: ink,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 22, height: 22, background: "#1d46c9", borderRadius: 4 }} />
          <div style={{ fontSize: 28, color: "#4c5870" }}>saiprranav.vercel.app</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ fontSize: 38, color: "#4c5870", maxWidth: 980, lineHeight: 1.3 }}>
            Extraction models, vector search and AI agents, taken from experiment to production.
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          {tags.map((t) => (
            <div
              key={t.text}
              style={{ fontSize: 28, fontWeight: 600, background: t.bg, padding: "10px 20px", borderRadius: 6 }}
            >
              {t.text}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
