"use client"

import { useEffect, useRef } from "react"

export function CursorEffect() {
  const position = useRef({ x: 0, y: 0 })
  const visible = useRef(false)
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      position.current = { x: e.clientX, y: e.clientY }
      if (!visible.current) visible.current = true
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 3}px)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${e.clientX - 12}px, ${e.clientY - 12}px)`
      }
    }

    const handleMouseLeave = () => {
      visible.current = false
      if (dotRef.current) dotRef.current.style.opacity = "0"
      if (ringRef.current) ringRef.current.style.opacity = "0"
    }

    const handleMouseEnter = () => {
      visible.current = true
      if (dotRef.current) dotRef.current.style.opacity = "1"
      if (ringRef.current) ringRef.current.style.opacity = "1"
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseenter", handleMouseEnter)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseenter", handleMouseEnter)
    }
  }, [])

  return (
    <div className="fixed pointer-events-none z-[60] hidden lg:block">
      <div
        ref={ringRef}
        className="w-6 h-6 rounded-full border border-primary/50 transition-opacity duration-300"
        style={{ position: "fixed", top: 0, left: 0 }}
      />
      <div
        ref={dotRef}
        className="w-1.5 h-1.5 rounded-full bg-primary transition-opacity duration-300"
        style={{ position: "fixed", top: 0, left: 0 }}
      />
    </div>
  )
}
