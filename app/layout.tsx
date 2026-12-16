import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { Poppins } from "next/font/google"

import { SITE_URL } from "@/lib/site"

import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
})


const title = "Wiam Rabie | AI Engineer — RAG, AI Agents & Digital Health"
const description =
  "Portfolio of Wiam Rabie, AI engineer based in Fès, Morocco. Applied generative AI (LLM, RAG, AI agents), full-stack development and digital health."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: "Wiam Rabie — Portfolio",
  authors: [{ name: "Wiam Rabie", url: SITE_URL }],
  keywords: [
    "Wiam Rabie",
    "AI Engineer",
    "Ingénieure IA",
    "RAG",
    "LLM",
    "AI Agents",
    "FastAPI",
    "Next.js",
    "Digital Health",
    "Fès",
    "Morocco",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Wiam Rabie",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: "#110D16",
  colorScheme: "dark",
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className={`${poppins.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
