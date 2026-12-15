import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";

// Inter Tight: headlines, proof numbers and the logo wordmark. Inter: body and UI.
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Momenta — Melbourne electricians",
  description:
    "Momenta builds and runs the lead system for Melbourne electricians.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The next/font variable classes belong on <html>, not <body>. globals.css
    // maps them onto --font-display/body/stat/alt inside a :root block, and a
    // custom property is substituted on the element that declares it — from
    // :root the raw --font-* vars on <body> are invisible, so every token
    // resolved to nothing and all four families fell back to system-ui.
    <html
      lang="en-AU"
      className={`${interTight.variable} ${inter.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
