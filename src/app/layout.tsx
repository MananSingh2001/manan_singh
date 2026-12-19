import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = "https://manansingh.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "MANAN.SYS — Manan Singh | Full-Stack & Production AI Engineer",
  description:
    "Senior Software Engineer I at HCLSoftware specializing in micro-frontend platforms, enterprise IAM, and production AI agents powered by Model Context Protocol (MCP) and LangGraph.",
  keywords: [
    "Manan Singh",
    "MANAN.SYS",
    "Full-Stack Engineer",
    "Production AI",
    "Model Context Protocol",
    "MCP",
    "LangGraph",
    "Micro-Frontends",
    "Next.js",
    "TypeScript",
    "HCLSoftware",
  ],
  authors: [{ name: "Manan Singh", url: "https://github.com/MananSingh2001" }],
  creator: "Manan Singh",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "MANAN.SYS — Manan Singh | Full-Stack & Production AI Engineer",
    description:
      "Interactive execution graph portfolio showcasing production AI agents, MCP servers, micro-frontend platforms, and enterprise architecture.",
    siteName: "MANAN.SYS",
  },
  twitter: {
    card: "summary_large_image",
    title: "MANAN.SYS — Manan Singh | Full-Stack & Production AI Engineer",
    description:
      "Production AI agents, MCP servers, micro-frontend platforms, and enterprise engineering at scale.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#07090E",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="bg-obsidian text-slate-100 font-sans antialiased overflow-x-hidden md:overflow-hidden selection:bg-cyan-400/25 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}
