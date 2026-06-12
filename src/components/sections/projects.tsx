"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, FlaskConical, Code2 } from "lucide-react"
import { GithubIcon } from "@/components/social-icons"

const categories = [
  { id: "all", label: "All Projects", icon: null },
  { id: "qa", label: "QA Projects", icon: FlaskConical },
  { id: "fullstack", label: "Full Stack", icon: Code2 },
]

const qaProjects = [
  {
    title: "API Testing using Postman & Newman",
    description: "API testing and automation of Domoney MFS APIs with comprehensive report generation using Postman collections and Newman CLI.",
    tech: ["Postman", "Newman", "JavaScript", "API Testing"],
    image: "API",
    category: "qa",
    links: { github: "https://github.com/rajaulislam/domoney-api-testing", demo: "https://github.com/rajaulislam/domoney-api-testing" },
  },
  {
    title: "API Performance Testing using JMeter",
    description: "Performance, load, stress, and TPS testing of applications using Apache JMeter with detailed analysis reports.",
    tech: ["JMeter", "Performance Testing", "Load Testing", "Stress Testing"],
    image: "JM",
    category: "qa",
    links: { github: "https://github.com/rajaulislam/jmeter-performance-tests", demo: "https://github.com/rajaulislam/jmeter-performance-tests" },
  },
  {
    title: "OrangeHRM Automation",
    description: "Login, Logout, Create User automation framework using Selenium WebDriver and TestNG with Page Object Model.",
    tech: ["Selenium", "TestNG", "Java", "Page Object Model"],
    image: "OH",
    category: "qa",
    links: { github: "https://github.com/rajaulislam/orangehrm-automation", demo: "https://github.com/rajaulislam/orangehrm-automation" },
  },
]

const fullstackProjects = [
  {
    title: "Dream Rider",
    description: "A modern vehicle rental platform with user authentication, booking management, and payment integration.",
    tech: ["React", "Node.js", "MongoDB", "Express.js"],
    image: "DR",
    category: "fullstack",
    links: { github: "https://github.com/rajaulislam/dream-rider", demo: "https://dream-rider.vercel.app" },
  },
  {
    title: "Travel GO",
    description: "Travel planning and booking application with itinerary management, destination guides, and real-time updates.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    image: "TG",
    category: "fullstack",
    links: { github: "https://github.com/rajaulislam/travel-go", demo: "https://travel-go.vercel.app" },
  },
  {
    title: "Osud Dokan",
    description: "Online pharmacy platform with medicine search, ordering system, and delivery tracking functionality.",
    tech: ["React", "Node.js", "MySQL", "Express.js"],
    image: "OD",
    category: "fullstack",
    links: { github: "https://github.com/rajaulislam/osud-dokan", demo: "https://osud-dokan.vercel.app" },
  },
]

const allProjects = [...qaProjects, ...fullstackProjects]

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("all")

  const filtered = activeCategory === "all" ? allProjects : allProjects.filter((p) => p.category === activeCategory)

  return (
    <section id="projects" className="py-24 relative bg-muted/30">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Projects</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Showcasing QA automation and full stack development work.
          </p>
        </motion.div>

        <div className="flex justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {Icon && <Icon className="h-4 w-4" />}
                {cat.label}
              </button>
            )
          })}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card hover className="h-full flex flex-col group">
                  <div className="h-40 rounded-lg bg-gradient-to-br from-indigo-500/10 to-blue-500/10 dark:from-indigo-500/5 dark:to-blue-500/5 border border-border flex items-center justify-center mb-4 overflow-hidden relative">
                    <span className="text-4xl font-bold text-primary/30 group-hover:scale-110 transition-transform duration-500">
                      {project.image}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="secondary" className="text-[10px]">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2 mt-auto">
                    <Button size="sm" variant="outline" asChild>
                      <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                        <GithubIcon className="h-3.5 w-3.5" />
                        Code
                      </a>
                    </Button>
                    <Button size="sm" asChild>
                      <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
