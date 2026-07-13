import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PersonaAI — Know Yourself Better with AI",
  description:
    "Discover your personality, career potential, learning style, relationship compatibility, and personal growth roadmap with PersonaAI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
