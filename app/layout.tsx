import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEO Content OS",
  description: "AI-powered answer engine content strategy and editorial workflow platform."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
