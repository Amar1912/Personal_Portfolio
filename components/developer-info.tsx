"use client"

import { motion } from "framer-motion"

export default function DeveloperInfo() {
  return (
    <>
      {/* Interactive Developer Text */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="fixed bottom-0 left-8 flex items-center gap-2 transform -rotate-90 origin-bottom-left z-50 mb-24"
      >
        <motion.div
          whileHover={{ x: 5 }}
          className="text-white/60 tracking-widest text-sm uppercase font-light hover:text-cyan-400 transition-colors duration-300"
        >
          Interactive Developer
        </motion.div>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="w-12 h-[1px] bg-gradient-to-r from-cyan-400 to-transparent"
        />
      </motion.div>

      {/* Animated Vertical Line */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: 80 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="fixed bottom-0 left-8 w-[1px] bg-gradient-to-t from-cyan-400 to-transparent"
      >
        <motion.div
          animate={{ 
            height: ["100%", "0%", "100%"],
            y: ["0%", "100%", "0%"]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          }}
          className="w-full h-1/2 bg-gradient-to-t from-cyan-400 via-cyan-400 to-transparent absolute top-0"
        />
      </motion.div>
    </>
  )
}