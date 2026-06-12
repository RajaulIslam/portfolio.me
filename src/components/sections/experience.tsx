"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Briefcase, Calendar, Building2 } from "lucide-react"

const experiences = [
  {
    role: "Junior QA Engineer",
    company: "MELDCX",
    period: "Sep 2026 – Present",
    description: [
      "Design and execute comprehensive test strategies for web and mobile applications",
      "Implement automated test suites using Selenium WebDriver and TestNG",
      "Perform API testing and automation with Postman and REST Assured",
      "Conduct performance testing using JMeter to ensure system reliability",
    ],
  },
  {
    role: "QA Automation Intern",
    company: "A1QA",
    period: "Jan 2025 – Aug 2025",
    description: [
      "Developed and maintained automated test scripts for regression testing",
      "Collaborated with development teams to identify and resolve defects early",
      "Created detailed test documentation and bug reports",
      "Participated in agile ceremonies and contributed to sprint planning",
    ],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Experience</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Work Experience</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Professional journey in QA and software development.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`relative flex flex-col md:flex-row gap-6 md:gap-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden md:block w-1/2" />

                <div className="absolute left-[-5px] md:left-1/2 md:-translate-x-1/2 top-1 w-3 h-3 rounded-full bg-primary ring-4 ring-background" />

                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:text-right" : "md:text-left"} pl-8 md:pl-0`}>
                  <Card hover className="relative">
                    <div className="flex items-center gap-2 text-sm text-primary mb-2">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{exp.period}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-muted-foreground mb-3">
                      <Building2 className="h-3.5 w-3.5" />
                      <span>{exp.company}</span>
                    </div>
                    <ul className="space-y-2">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <Briefcase className="h-3.5 w-3.5 mt-0.5 shrink-0 text-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
