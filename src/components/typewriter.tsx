"use client"

import { useState, useEffect } from "react"

const roles = [
  "Junior QA Engineer",
  "SDET",
  "Automation Tester",
  "API Tester",
  "Performance Tester",
  "Full Stack Developer",
]

export function Typewriter() {
  const [index, setIndex] = useState(0)
  const [char, setChar] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[index]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && char < current.length) {
      timeout = setTimeout(() => setChar((c) => c + 1), 80)
    } else if (!deleting && char === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && char > 0) {
      timeout = setTimeout(() => setChar((c) => c - 1), 40)
    } else if (deleting && char === 0) {
      setDeleting(false)
      setIndex((i) => (i + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [char, deleting, index])

  return (
    <span className="text-primary">
      {roles[index].slice(0, char)}
      <span className="animate-pulse">|</span>
    </span>
  )
}
