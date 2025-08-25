import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { SoundProvider } from "@/components/sound-provider"
import { DataProvider } from "@/contexts/data-context"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Trillion Games - Indie Gaming Studio",
  description: "Cutting-edge indie games from the future",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen bg-black text-white`}>
        <DataProvider>
          <SoundProvider>{children}</SoundProvider>
        </DataProvider>
      </body>
    </html>
  )
}
