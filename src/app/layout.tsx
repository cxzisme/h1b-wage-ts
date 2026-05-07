import type { Metadata } from "next";
import "./globals.css";
import "maplibre-gl/dist/maplibre-gl.css";

export const metadata: Metadata = {
  title: "H-1B Wage Atlas — Prevailing Wages by County",
  description:
    "Interactive U.S. county map of H-1B prevailing wage levels (L1–L4) for analyst and management roles.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
