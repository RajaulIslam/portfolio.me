"use client"

import { useRef, type ReactNode } from "react"
import { cn } from "@/lib/utils"

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className, hover = false }: CardProps) {
  const glowRef = useRef<HTMLDivElement>(null)

  const handleMove = (e: React.MouseEvent) => {
    if (!hover) return
    const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    if (glowRef.current) {
      glowRef.current.style.setProperty("--x", `${x}px`)
      glowRef.current.style.setProperty("--y", `${y}px`)
      glowRef.current.style.opacity = "1"
    }
  }

  const handleLeave = () => {
    if (glowRef.current) glowRef.current.style.opacity = "0"
  }

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(
        "relative rounded-xl border border-border bg-card p-6 overflow-hidden",
        hover && "transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1",
        className
      )}
    >
      {hover && (
        <div
          ref={glowRef}
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(400px circle at var(--x, 50%) var(--y, 50%), rgba(99,102,241,0.08), transparent 60%)`,
            }}
          />
        </div>
      )}
      <div className="relative z-10">{children}</div>
    </div>
  )
}

export function CardHeader({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mb-4", className)}>{children}</div>
}

export function CardContent({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("", className)}>{children}</div>
}
