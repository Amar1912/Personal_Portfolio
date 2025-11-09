"use client"

import { useRef, useEffect } from "react"
import { motion, useAnimation } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import * as THREE from "three"

interface FloatingSkillCardProps {
  skill: {
    name: string
    level: number
    category: string
    color: string
  }
  index: number
}

export default function FloatingSkillCard({ skill, index }: FloatingSkillCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const controls = useAnimation()

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!cardRef.current) return

      const rect = cardRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const mouseX = e.clientX
      const mouseY = e.clientY

      // Calculate distance from center
      const distanceX = mouseX - centerX
      const distanceY = mouseY - centerY

      // Calculate rotation based on mouse position
      const rotateY = (distanceX / rect.width) * 20 // max 20 degrees
      const rotateX = -(distanceY / rect.height) * 20 // max 20 degrees

      controls.start({
        rotateX,
        rotateY,
        transition: { type: "spring", stiffness: 400, damping: 30 }
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [controls])

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="perspective-1000"
      style={{ transformStyle: "preserve-3d" }}
      animate={controls}
    >
      <Card className="glass-morphism border-white/20 hover:border-cyan-400/50 transition-all duration-300 transform-gpu">
        <CardContent className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-white">{skill.name}</h3>
            <span className="text-sm text-white/60">{skill.category}</span>
          </div>
          
          <div className="space-y-2">
            <Progress value={skill.level} className="h-2 bg-white/10" />
            <div className="flex justify-between text-sm text-white/60">
              <span>Proficiency</span>
              <span>{skill.level}%</span>
            </div>
          </div>

          {/* 3D Glow Effect */}
          <div
            className="absolute inset-0 rounded-lg opacity-30 blur-xl transition-opacity duration-500"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${skill.color}40 0%, transparent 70%)`,
              mixBlendMode: "screen",
            }}
          />
        </CardContent>
      </Card>
    </motion.div>
  )
}