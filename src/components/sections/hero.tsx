"use client"

import Image from "next/image"
import { useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { Download, ArrowRight, Mail, MapPin } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/social-icons"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Typewriter } from "@/components/typewriter"
import { HeroParticles } from "@/components/hero-particles"

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const targetRef = useRef({ x: -999, y: -999 })
  const currentRef = useRef({ x: -999, y: -999 })
  const rafRef = useRef(0)
  const isMobile = useRef(false)
  const reducedMotion = useRef(false)

  useEffect(() => {
    isMobile.current = window.matchMedia("(pointer: coarse)").matches
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (isMobile.current || reducedMotion.current) return

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const update = () => {
      const overlay = overlayRef.current
      const glow = glowRef.current

      currentRef.current.x = lerp(currentRef.current.x, targetRef.current.x, 0.12)
      currentRef.current.y = lerp(currentRef.current.y, targetRef.current.y, 0.12)

      if (overlay) {
        overlay.style.setProperty("--mx", `${currentRef.current.x}px`)
        overlay.style.setProperty("--my", `${currentRef.current.y}px`)
      }
      if (glow) {
        glow.style.setProperty("--mx", `${currentRef.current.x}px`)
        glow.style.setProperty("--my", `${currentRef.current.y}px`)
      }

      rafRef.current = requestAnimationFrame(update)
    }

    const handleMove = (e: MouseEvent) => {
      const rect = sectionRef.current?.getBoundingClientRect()
      if (!rect) return
      targetRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }

    const handleLeave = () => {
      targetRef.current = { x: -999, y: -999 }
    }

    document.addEventListener("mousemove", handleMove, { passive: true })
    sectionRef.current?.addEventListener("mouseleave", handleLeave)
    rafRef.current = requestAnimationFrame(update)

    return () => {
      document.removeEventListener("mousemove", handleMove)
      document.removeEventListener("mouseleave", handleLeave)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
    >
      {/* Background image (revealed by spotlight) */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/banner.png"
          alt=""
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      </div>
      <HeroParticles />

      {/* Warm gold glow around the spotlight */}
      <div
        ref={glowRef}
        className="hero-spotlight-glow"
        aria-hidden="true"
      />

      {/* Dark overlay with spotlight mask */}
      <div
        ref={overlayRef}
        className="hero-spotlight-overlay"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Badge variant="outline" className="text-sm px-4 py-1.5 border-primary/30 text-primary bg-background/50 backdrop-blur-sm">
                Available for opportunities
              </Badge>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Hi, I&apos;m{" "}
                <span className="bg-gradient-to-r from-indigo-600 via-blue-500 to-purple-600 dark:from-indigo-400 dark:via-blue-300 dark:to-purple-400 bg-clip-text text-transparent">
                  Rajaul Islam
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <p className="text-xl md:text-2xl text-muted-foreground font-medium h-8">
                <Typewriter />
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex items-center gap-2 text-muted-foreground"
            >
              <MapPin className="h-4 w-4 text-primary" />
              <span>Dhaka, Bangladesh</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-muted-foreground leading-relaxed max-w-lg"
            >
              Passionate Software Quality Assurance Engineer with expertise in Manual Testing, Automation Testing, API Testing, Performance Testing, and Full Stack Development.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-3"
            >
              <Button size="lg" asChild>
                <a href="/resume.pdf" download>
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#contact">
                  Contact Me
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <a href="#projects">
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex items-center gap-4 pt-2"
            >
              <a
                href="https://github.com/rajaulislam"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-muted/80 backdrop-blur-sm hover:bg-primary/10 hover:text-primary transition-all duration-300"
                aria-label="GitHub"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/in/rajaulislam"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-muted/80 backdrop-blur-sm hover:bg-primary/10 hover:text-primary transition-all duration-300"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a
                href="mailto:rajaulislam.cse@gmail.com"
                className="p-2.5 rounded-full bg-muted/80 backdrop-blur-sm hover:bg-primary/10 hover:text-primary transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative">
              <div className="w-80 h-80 rounded-full bg-gradient-to-br from-indigo-500 via-blue-500 to-purple-600 p-1 animate-float">
                <div className="w-full h-full rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl font-bold bg-gradient-to-r from-indigo-600 to-blue-500 dark:from-indigo-400 dark:to-blue-300 bg-clip-text text-transparent">
                      RI
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">Rajaul Islam</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl bg-card/80 backdrop-blur-sm border border-border p-4 shadow-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-primary">3+</div>
                  <div className="text-[10px] text-muted-foreground">Years Learning</div>
                </div>
              </div>
              <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full bg-card/80 backdrop-blur-sm border border-border p-3 shadow-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-base font-bold text-primary">20+</div>
                  <div className="text-[9px] text-muted-foreground">Projects</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
