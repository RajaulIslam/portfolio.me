"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { GraduationCap, Award } from "lucide-react"

const education = [
  {
    degree: "BSc in Computer Science & Engineering",
    institution: "Daffodil International University",
    grade: "CGPA: 3.77 / 4.00",
    period: "2021 – 2025",
    icon: GraduationCap,
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Gazipur City College",
    grade: "GPA: 4.34 / 5.00",
    period: "2018 – 2020",
    icon: Award,
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Palla Mahbub Adarsha High School",
    grade: "GPA: 4.50 / 5.00",
    period: "2016 – 2018",
    icon: Award,
  },
]

export function EducationSection() {
  return (
    <section id="education" className="py-24 relative bg-muted/30">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Education</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Academic Background</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Educational journey in computer science and engineering.
          </p>
        </motion.div>

        <div className="relative max-w-2xl mx-auto">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative pl-16"
              >
                <div className="absolute left-[18px] top-2 w-3 h-3 rounded-full bg-primary ring-4 ring-background" />

                <Card hover>
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                      <edu.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="font-bold">{edu.degree}</h3>
                        <span className="text-xs text-muted-foreground whitespace-nowrap">{edu.period}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{edu.institution}</p>
                      <Badge variant="outline" className="text-xs border-green-500/30 text-green-600 dark:text-green-400">
                        {edu.grade}
                      </Badge>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
