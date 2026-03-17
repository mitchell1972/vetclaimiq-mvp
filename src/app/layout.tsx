import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VetClaimIQ - VA Disability Rating Tool",
  description: "Analyze your VA disability ratings, find missed opportunities, and discover secondary conditions.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 min-h-screen antialiased">{children}</body>
    </html>
  );
}
