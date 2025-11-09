import type React from "react"
import type { Metadata } from "next"
import { Inter, Sora } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import DeveloperInfo from "@/components/developer-info"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" })

export const metadata: Metadata = {
  title: "Amar Dhadbale - Portfolio",
  description: "Inventing tomorrow's web, one line of code at a time.",
  keywords: ["developer", "portfolio", "full-stack", "web developer", "embedded systems"],
  authors: [{ name: "Amar Dhadbale" }],
  openGraph: {
    title: "Amar Dhadbale - Portfolio",
    description: "Inventing tomorrow's web, one line of code at a time.",
    type: "website",
  },
    generator: 'senotron'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${sora.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
          <Toaster />
          <DeveloperInfo />
        </ThemeProvider>
      </body>
    </html>
  )
}
