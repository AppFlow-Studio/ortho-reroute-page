import type React from "react"
import type { Metadata } from "next"
import { Inter, Merriweather } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const merriweather = Merriweather({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-merriweather",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Mountain Spine & Orthopedics - Advanced Orthopedic Care in Central Florida",
  description:
    "Leading orthopedic specialists providing comprehensive bone, joint, and muscle care with cutting-edge treatments and personalized recovery plans.",
  generator: "v0.app",
  keywords: "orthopedic, bone care, joint replacement, sports medicine, Central Florida, orthopedic surgeon",
  authors: [{ name: "Mountain Spine & Orthopedics Medical Group" }],
  openGraph: {
    title: "Mountain Spine & Orthopedics - Advanced Orthopedic Care",
    description: "Leading orthopedic specialists in Central Florida",
    type: "website",
  },
  icons: {
    icon: "/favicon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${merriweather.variable}`}>
      <body className="font-sans antialiased">
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
