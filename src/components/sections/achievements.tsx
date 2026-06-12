"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { BookOpen, FolderGit2, Wrench, Code2 } from "lucide-react"

const stats = [
  { icon: BookOpen, value: 3, suffix: "+", label: "Years Learning", color: "from-blue-500 to-cyan-500" },
  { icon: FolderGit2, value: 20, suffix: "+", label: "Projects Completed", color: "from-indigo-500 to-purple-500" },
  { icon: Wrench, value: 15, suffix: "+", label: "Testing Tools", color: "from-green-500 to-emerald-500" },
  { icon: Code2, value: 12, suffix: "+", label: "Technologies Used", color: "from-orange-500 to-red-500" },
]

function AnimatedCounter({ value, suffix, isInView }: { value: number; suffix: string; isInView: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 2000
    const step = Math.max(1, Math.floor(value / 60))
    const interval = setInterval(() => {
      start += step
      if (start >= value) {
        setCount(value)
        clearInterval(interval)
      } else {
        setCount(start)
      }
    }, duration / 60)
    return () => clearInterval(interval)
  }, [value, isInView])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

export function AchievementsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="achievements" className="py-24 relative bg-muted/30">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Achievements</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">By the Numbers</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Milestones that reflect dedication and growth.
          </p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-center p-6 rounded-xl bg-card border border-border hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1">
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${stat.color} text-white mb-4`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold mb-1 text-foreground">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} isInView={isInView} />
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
