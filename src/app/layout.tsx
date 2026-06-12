import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";
import InteractiveBackground from "@/components/ui/InteractiveBackground";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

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
    <html lang="en" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <body className="bg-black text-white antialiased selection:bg-violet-500/30 selection:text-violet-200">
        <CustomCursor />
        <InteractiveBackground />
        <div className="relative z-10 min-h-screen w-full">
          {children}
        </div>
      </body>
    </html>
  );
}