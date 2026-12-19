import type { Metadata, Viewport } from "next";
import { Cinzel, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
  weight: ["500", "600", "700"],
});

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
  title: "Manan Singh — Cosmic Yggdrasil | Full-Stack & Production AI Engineer",
  description:
    "Senior Software Engineer I at HCLSoftware specializing in Agentic AI & MCP backends, Module Federation micro-frontends, enterprise IAM, and Core Web Vitals engineering.",
  keywords: [
    "Manan Singh",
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
    title: "Manan Singh — Full-Stack & Production AI Engineer",
    description:
      "A luminous cosmic network mapping Manan Singh's work across production AI agents, MCP servers, micro-frontend platforms, and enterprise architecture.",
    siteName: "Manan Singh",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manan Singh — Full-Stack & Production AI Engineer",
    description:
      "Production AI agents, MCP servers, micro-frontend platforms, and enterprise engineering at scale.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#05070D",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="bg-cosmic text-slate-100 font-sans antialiased overflow-x-hidden md:overflow-hidden selection:bg-[#F5C451]/25 selection:text-amber-100">
        {children}
      </body>
    </html>
  );
}
