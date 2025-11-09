"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import FloatingSkillCard from "@/components/3d/floating-skills-card"
import { useIsMobile } from "@/hooks/use-mobile"

const skillsData = [
  { name: "Frontend Development", level: 90, category: "Web", color: "#61DAFB" },
  { name: "Backend Development", level: 85, category: "Web", color: "#3C873A" },
  { name: "React & Next.js", level: 88, category: "Frontend", color: "#61DAFB" },
  { name: "TypeScript", level: 85, category: "Programming", color: "#3178C6" },
  { name: "Node.js", level: 82, category: "Backend", color: "#339933" },
  { name: "DevOps & CI/CD", level: 75, category: "Infrastructure", color: "#2496ED" },
  { name: "UI/UX Design", level: 80, category: "Design", color: "#FF61F6" }
]

export default function SkillsSection() {
  const isMobile = useIsMobile()
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { margin: "-100px" })

  return (
    <section id="skills" className="py-20 relative min-h-screen">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 via-cyan-500/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 liquid-gradient font-sora">Skills Matrix</h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            A comprehensive overview of my technical expertise and professional skills.
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          style={{
            perspective: isMobile ? "none" : "2000px",
            transformStyle: "preserve-3d"
          }}
        >
          {skillsData.map((skill, index) => (
            <FloatingSkillCard 
              key={skill.name}
              skill={skill}
              index={index}
            />
          ))}
        </motion.div>
      </div>

      {/* Background Particles or Glow Effect */}
      {isInView && !isMobile && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 mix-blend-overlay blur-3xl" />
        </div>
      )}
    </section>
  )
}
