import type { InputHTMLAttributes } from "react"

import { cn } from "@/lib/utils"

export function Input({
  className,
  type = "text",
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-xl border border-border bg-background px-4 py-2 text-sm shadow-sm outline-none transition focus-visible:border-sky-500 focus-visible:ring-4 focus-visible:ring-sky-500/10",
        "placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}
