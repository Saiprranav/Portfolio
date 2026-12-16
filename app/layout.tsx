import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import { siteUrl } from "@/lib/data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Saiprranav Segar | Applied ML and NLP",
  description:
    "Portfolio of Saiprranav Segar, an applied ML and NLP practitioner who leads a four-member team building extraction models, vector search and AI agents.",
  openGraph: {
    title: "Saiprranav Segar | Applied ML and NLP",
    description: "Extraction models, vector search and AI agents, taken from experiment to production.",
    type: "website",
    siteName: "Saiprranav Segar",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

// Runs before first paint so the saved theme never flashes.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}
if(["marker","night","monsoon","forest","plum","marigold"].indexOf(t)<0){t=matchMedia("(prefers-color-scheme: dark)").matches?"night":"marker"}
document.documentElement.dataset.theme=t})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="marker" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`.rv{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
