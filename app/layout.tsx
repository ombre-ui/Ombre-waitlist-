import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ombre — Your AI team is coming",
  description:
    "Ombre brings General AI and specialized AI Mentors together around your work."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
