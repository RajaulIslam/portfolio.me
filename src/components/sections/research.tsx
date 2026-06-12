"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, FlaskConical, BrainCircuit } from "lucide-react"

export function ResearchSection() {
  return (
    <section id="research" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Research</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Research Work</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Academic research combining machine learning with healthcare data analysis.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <Card hover className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-bl-full" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
                  <BrainCircuit className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold">Machine Learning Research</h3>
              </div>

              <h4 className="text-lg font-semibold mb-3 text-primary">
                Prediction of Child Disease Based on Statistical Analysis of Survey Data Using Machine Learning
              </h4>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                This research focuses on developing a predictive model for child diseases using statistical analysis of survey data and machine learning algorithms. The study aims to identify key risk factors and early warning signs to enable timely intervention and improved healthcare outcomes for children.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {["Machine Learning", "Statistical Analysis", "Python", "Healthcare", "Data Science"].map((t) => (
                  <Badge key={t} variant="secondary">{t}</Badge>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <FlaskConical className="h-4 w-4 text-primary mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground">Methodology</p>
                    <p className="text-sm font-medium">Supervised Learning</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <BookOpen className="h-4 w-4 text-primary mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground">Status</p>
                    <p className="text-sm font-medium">Published Research</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
