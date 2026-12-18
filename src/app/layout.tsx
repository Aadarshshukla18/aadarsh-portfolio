import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Aadarsh Shukla",
  description:
    "Official portfolio of Aadarsh Shukla, AI/ML Engineer and Co-Founder & CTO at CoreBase. Explore AI projects, skills, experience and achievements.",
  applicationName: "Aadarsh Shukla Portfolio",
  keywords: [
    "Aadarsh Shukla",
    "AI/ML Engineer",
    "Machine Learning",
    "Artificial Intelligence",
    "CoreBase",
    "AI Projects",
  ],
  openGraph: {
    title: "Aadarsh Shukla | AI/ML Engineer",
    description:
      "Explore my AI/ML projects, technical skills and professional experience.",
    url: "https://aadarshshukla.in",
    siteName: "Aadarsh Shukla Portfolio",
    type: "website",
  },
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
