import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WaiverFast — Free Liability Waiver Generator",
  description:
    "Generate professional liability waivers, release of liability forms, and assumption of risk agreements in minutes. 100% free, no signup, privacy-first.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
