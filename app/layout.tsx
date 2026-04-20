import type { Metadata } from "next"

import { Navbar } from "@/components/navbar"
import { APP_NAME } from "@/lib/constants"

import "./globals.css"

export const metadata: Metadata = {
  title: APP_NAME,
  description: "Sistema de gestion aeroportuaria para operaciones BOG.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <div className="min-h-screen bg-[linear-gradient(180deg,_#d9d9de_0%,_#ececef_16%,_#f4f4f5_100%)]">
          <header className="border-b border-border/70 bg-background/85 backdrop-blur">
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between p-6">
              <div className="space-y-1">
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-muted-foreground">
                  BOG Airport System
                </p>
                <h1 className="text-2xl font-semibold tracking-tight">
                  {APP_NAME}
                </h1>
              </div>
            </div>
            <Navbar />
          </header>

          <main className="mx-auto w-full max-w-6xl p-6">{children}</main>
        </div>
      </body>
    </html>
  )
}
