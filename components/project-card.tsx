"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Github, Globe } from "lucide-react"

interface ProjectCardProps {
  title: string
  description?: string
  videoUrl?: string
  technologies?: string[]
  githubUrl?: string
  liveUrl?: string
  index: number
}

export default function ProjectCard({
  title,
  description,
  videoUrl,
  technologies,
  githubUrl,
  liveUrl,
  index,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="glass-morphism border-white/20 hover:border-cyan-400/50 transition-all duration-300 h-full">
        <CardContent className="p-4">
          {/* Video Preview or placeholder */}
          <div className="relative aspect-video w-full mb-4 rounded-lg overflow-hidden bg-black/20 flex items-center justify-center">
            {videoUrl ? (
              <video src={videoUrl} className="w-full h-full object-cover" autoPlay loop muted playsInline />
            ) : (
              <div className="text-white/60">No preview available</div>
            )}
          </div>

          {/* Project Info */}
          <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
          <p className="text-white/70 text-sm mb-4">{description || "No description provided."}</p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-4">
            {(technologies || []).map((tech) => (
              <Badge key={tech} variant="secondary" className="bg-white/10 text-white text-xs">
                {tech}
              </Badge>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-3">
            {githubUrl ? (
              <Button variant="outline" size="sm" className="glass-morphism border-purple-400/50 hover:border-purple-300" onClick={() => window.open(githubUrl, "_blank")}> 
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </Button>
            ) : (
              <Button variant="outline" size="sm" className="glass-morphism border-white/10 text-white/60" disabled>
                GitHub
              </Button>
            )}

            {liveUrl ? (
              <Button variant="outline" size="sm" className="glass-morphism border-cyan-400/50 hover:border-cyan-300" onClick={() => window.open(liveUrl, "_blank")}> 
                <Globe className="w-4 h-4 mr-2" />
                Live Demo
              </Button>
            ) : null}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}