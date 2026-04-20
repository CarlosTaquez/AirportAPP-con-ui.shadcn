"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

const navigationLinks = [
  { href: "/", label: "Inicio" },
  { href: "/flights", label: "Vuelos" },
  { href: "/gates", label: "Puertas" },
  { href: "/reservations", label: "Reservas" },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="border-t border-border/60 bg-background/60">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap gap-2 p-6 pt-4">
        {navigationLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-all",
              pathname === link.href
                ? "bg-black text-white shadow-[0_12px_30px_-16px_rgba(0,0,0,0.85)]"
                : "bg-black/5 text-muted-foreground hover:bg-white hover:text-foreground hover:shadow-sm"
            )}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
