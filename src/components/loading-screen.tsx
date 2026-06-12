"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function LoadingScreen() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>

    const handleLoad = () => {
      timeout = setTimeout(() => setLoading(false), 500)
    }

    if (document.readyState === "complete") {
      handleLoad()
    } else {
      window.addEventListener("load", handleLoad)
      timeout = setTimeout(() => setLoading(false), 3000)
    }

    return () => {
      window.removeEventListener("load", handleLoad)
      clearTimeout(timeout)
    }
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">RI</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 160 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="h-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full mx-auto"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
