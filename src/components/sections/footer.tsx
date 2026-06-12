"use client"

import { Mail, Heart } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/social-icons"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-blue-500 dark:from-indigo-400 dark:to-blue-300 bg-clip-text text-transparent mb-1">
              Rajaul Islam
            </div>
            <p className="text-sm text-muted-foreground">
              Junior QA Engineer <span className="text-foreground">|</span> SDET <span className="text-foreground">|</span> Full Stack Developer
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/rajaulislam"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-muted hover:bg-primary/10 hover:text-primary transition-all duration-300"
              aria-label="GitHub"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com/in/rajaulislam"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-muted hover:bg-primary/10 hover:text-primary transition-all duration-300"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href="mailto:rajaulislam.cse@gmail.com"
              className="p-2.5 rounded-full bg-muted hover:bg-primary/10 hover:text-primary transition-all duration-300"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
            &copy; {year} Rajaul Islam. Built with <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500" /> using Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
