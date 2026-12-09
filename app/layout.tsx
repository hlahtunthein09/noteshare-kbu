import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Suspense } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFrame } from "@/components/site-frame";
import { BackButton } from "@/components/back-button";
import "./globals.css";

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  title: "NoteShare KBU",
  description: "A student-led demo library of shared course materials.",
};

const inter = Inter({
  variable: "--font-inter",
  display: "swap",
  subsets: ["latin"],
});
const mono = JetBrains_Mono({ variable: "--font-mono", display: "swap", subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} ${mono.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          disableTransitionOnChange
        >
          <Suspense fallback={<p role="status" className="notice">Loading NoteShare…</p>}><SiteFrame>
          <a className="skip-link" href="#main-content">Skip to content</a>
          <Suspense fallback={<header className="site-header"><span className="brand">NoteShare KBU</span></header>}><SiteHeader /></Suspense>
          <BackButton />
          <main className="site-main" id="main-content"><Suspense fallback={<p role="status" className="notice">Loading NoteShare…</p>}>{children}</Suspense></main>
          <footer className="site-footer">NoteShare KBU is a student-led demo, not an official university service. Sample courses and materials are fictional.</footer>
          </SiteFrame></Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
