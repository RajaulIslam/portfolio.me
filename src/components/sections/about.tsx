"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShieldCheck, FlaskConical, Code2, BrainCircuit, GraduationCap, Bug } from "lucide-react"

const highlights = [
  {
    icon: Bug,
    title: "QA Automation Background",
    description: "Experienced in automated testing with Selenium, TestNG, and Appium for robust test coverage.",
  },
  {
    icon: FlaskConical,
    title: "Testing Expertise",
    description: "Proficient in Manual, API, and Performance testing methodologies.",
  },
  {
    icon: ShieldCheck,
    title: "Software Quality Mindset",
    description: "Committed to delivering bug-free, reliable software through rigorous QA practices.",
  },
  {
    icon: Code2,
    title: "Full Stack Development",
    description: "Building modern web applications with React, Next.js, Node.js, and databases.",
  },
  {
    icon: BrainCircuit,
    title: "Continuous Learning",
    description: "Always exploring new tools, frameworks, and best practices in software engineering.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">About Me</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Who I Am</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A detail-oriented QA Engineer with a passion for building and breaking software to ensure the highest quality standards.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1"
          >
            <Card className="h-full">
              <div className="text-center space-y-4">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 p-1 mx-auto">
                  <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">RI</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Rajaul Islam</h3>
                  <p className="text-sm text-muted-foreground">Junior QA Engineer | SDET</p>
                </div>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>📍 Dhaka, Bangladesh</p>
                  <p>📧 rajaulislam.cse@gmail.com</p>
                  <p>🔗 github.com/rajaulislam</p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="grid gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Card hover className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
