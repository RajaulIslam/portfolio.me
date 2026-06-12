import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/navbar"
import { ScrollProgress } from "@/components/scroll-progress"
import { BackToTop } from "@/components/back-to-top"
import { LoadingScreen } from "@/components/loading-screen"
import { CursorEffect } from "@/components/cursor-effect"

import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Rajaul Islam | Junior QA Engineer | SDET | Full Stack Developer",
    template: "%s | Rajaul Islam",
  },
  metadataBase: new URL("https://rajaulislam.dev"),
  description:
    "Passionate Software Quality Assurance Engineer with expertise in Manual Testing, Automation Testing, API Testing, Performance Testing, and Full Stack Development. Based in Dhaka, Bangladesh.",
  keywords: [
    "QA Engineer",
    "SDET",
    "Automation Testing",
    "Manual Testing",
    "API Testing",
    "Performance Testing",
    "Selenium",
    "Postman",
    "JMeter",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Rajaul Islam",
    "Dhaka",
    "Bangladesh",
  ],
  authors: [{ name: "Rajaul Islam" }],
  creator: "Rajaul Islam",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rajaulislam.dev",
    siteName: "Rajaul Islam",
    title: "Rajaul Islam | Junior QA Engineer | SDET | Full Stack Developer",
    description:
      "Passionate Software Quality Assurance Engineer with expertise in Manual Testing, Automation Testing, API Testing, Performance Testing, and Full Stack Development.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rajaul Islam - Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajaul Islam | Junior QA Engineer | SDET | Full Stack Developer",
    description:
      "Passionate Software Quality Assurance Engineer with expertise in Manual Testing, Automation Testing, API Testing, Performance Testing, and Full Stack Development.",
    images: ["/og-image.png"],
    creator: "@rajaulislam",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark')
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <LoadingScreen />
          <Navbar />
          <ScrollProgress />
          <CursorEffect />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  )
}
