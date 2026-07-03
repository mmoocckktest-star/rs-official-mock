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
  title: "RS Official Mock | SSC CGL Mock Tests",
  description:
    "Practice SSC CGL, CHSL, MTS, GD and other government exam mock tests in English & Hindi.",
  keywords: [
    "SSC CGL",
    "SSC Mock Test",
    "SSC CHSL",
    "SSC GD",
    "Ravi Sehwag Official",
    "RS Official Mock",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-slate-950 text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}