"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, BugPlay, Globe, Gauge, Code, Database, GanttChart, Monitor, Server, Wrench, Sparkles } from "lucide-react"

const skillCategories = [
  {
    title: "Manual Testing",
    icon: FileText,
    skills: ["Test Case Design", "Bug Reporting", "Test Execution"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Automation Testing",
    icon: BugPlay,
    skills: ["Selenium", "TestNG", "Appium"],
    color: "from-indigo-500 to-purple-500",
  },
  {
    title: "API Testing",
    icon: Globe,
    skills: ["Postman", "Newman", "REST Assured"],
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Performance Testing",
    icon: Gauge,
    skills: ["JMeter", "Load Testing", "Stress Testing"],
    color: "from-orange-500 to-red-500",
  },
  {
    title: "Programming",
    icon: Code,
    skills: ["Java", "JavaScript", "Python", "C"],
    color: "from-yellow-500 to-amber-500",
  },
  {
    title: "Frontend",
    icon: Monitor,
    skills: ["React", "Next.js", "HTML", "CSS", "TypeScript"],
    color: "from-sky-500 to-blue-500",
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express.js"],
    color: "from-teal-500 to-green-500",
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MongoDB", "MySQL"],
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["GitHub", "VS Code", "IntelliJ IDEA"],
    color: "from-violet-500 to-purple-500",
  },
]

const proficiencySkills = [
  { name: "Selenium", level: 90 },
  { name: "Postman / API Testing", level: 92 },
  { name: "JMeter", level: 85 },
  { name: "Java", level: 80 },
  { name: "JavaScript / TypeScript", level: 82 },
  { name: "React / Next.js", level: 78 },
  { name: "Node.js / Express", level: 75 },
  { name: "SQL / MongoDB", level: 72 },
]

function SkillBar({ name, level, index }: { name: string; level: number; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="space-y-1.5"
    >
      <div className="flex justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 + index * 0.08, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500"
        />
      </div>
    </motion.div>
  )
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative bg-muted/30">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Skills & Expertise</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Skills</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit spanning QA automation, development, and testing.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2">
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg font-semibold mb-6 flex items-center gap-2"
            >
              <Sparkles className="h-4 w-4 text-primary" />
              Proficiency
            </motion.h3>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {proficiencySkills.map((skill, i) => (
                <SkillBar key={skill.name} {...skill} index={i} />
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="h-full">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-500" />
                Currently Learning
              </h3>
              <div className="flex flex-wrap gap-2">
                {["Cypress", "Playwright", "Docker", "Kubernetes", "AWS", "CI/CD", "GraphQL"].map((s) => (
                  <Badge key={s} variant="secondary">{s}</Badge>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Always exploring new tools to expand my QA and development toolkit.
              </p>
            </Card>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Card hover className="h-full group relative overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2.5 rounded-lg bg-gradient-to-br ${category.color} text-white`}>
                      <category.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold text-lg">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
