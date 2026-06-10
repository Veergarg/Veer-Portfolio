import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Veer | Full-Stack Developer",
  description:
    "Full-Stack Developer specializing in Web, Mobile & AI-Powered Products. Available for freelance work.",
  keywords: [
    "Full Stack Developer",
    "Web Developer",
    "Mobile App Developer",
    "AI Developer",
    "Freelance Developer",
    "React Developer",
    "Next.js Developer",
    "India",
  ],
  authors: [{ name: "Veer" }],
  openGraph: {
    title: "Veer | Full-Stack Developer",
    description:
      "Full-Stack Developer specializing in Web, Mobile & AI-Powered Products. Available for freelance work.",
    url: "https://veer-portfolio-six.vercel.app",
    siteName: "Veer Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Veer | Full-Stack Developer",
    description:
      "Full-Stack Developer specializing in Web, Mobile & AI-Powered Products. Available for freelance work.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}