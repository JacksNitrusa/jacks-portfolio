import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jacks Nitrusa | AI-Powered Full Stack Developer",
  description:
    "Portfolio of Jacks Nitrusa — Full Stack Developer specializing in React, Next.js, Python, AI, and Shopify for international clients.",
  openGraph: {
    title: "Jacks Nitrusa | AI-Powered Full Stack Developer",
    description:
      "5+ years building scalable web apps, AI tools, and mobile solutions. Based in Brazil, available worldwide.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
