"use client"

import { useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card } from "@/components/ui/card"

interface Project {
  title: string
  thumbnail: string
  model?: string
  description?: string
  link?: string
}

const projects: Project[] = [
  {
    title: "Alice in wonderland",
    thumbnail: "/projects/alice.jpg",
    model: "https://www.tripo3d.ai/app/model/a928e0f7-62f4-4f4b-905a-ad072f0e701c",
    description: "An immersive 3D experience inspired by Alice in Wonderland"
  },
  {
    title: "Dope accessories in Roblox",
    thumbnail: "/projects/roblox.jpg",
    description: "Custom 3D accessories created for Roblox platform"
  },
  {
    title: "Van Gogh's bedroom",
    thumbnail: "/projects/vangogh.jpg",
    description: "3D recreation of Van Gogh's famous bedroom painting"
  },
  {
    title: "Palworld but in Minecraft",
    thumbnail: "/projects/palworld.jpg",
    description: "Palworld-inspired creations in Minecraft"
  },
  {
    title: "Nana's Legoland",
    thumbnail: "/projects/lego.jpg",
    description: "A LEGO-inspired 3D world"
  }
]

export default function ProjectGallery() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div className="relative h-screen w-full overflow-hidden" ref={containerRef}>
      <div className="absolute inset-0 flex items-center">
        <div className="relative w-full h-[600px]">
          {projects.map((project, index) => {
            const yOffset = index * 120 // Vertical spacing between projects
            const isHovered = hoveredIndex === index
            
            return (
              <motion.div
                key={project.title}
                className="absolute left-1/2 transform -translate-x-1/2"
                initial={{ y: yOffset }}
                animate={{ 
                  y: yOffset,
                  scale: isHovered ? 1.1 : 1,
                  zIndex: isHovered ? 10 : 1
                }}
                style={{
                  filter: isHovered ? 'brightness(1.2)' : 'brightness(1)'
                }}
                whileHover={{ scale: 1.1 }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                onClick={() => setSelectedProject(project)}
              >
                <Card className="w-[300px] h-[200px] glass-morphism border-white/20 hover:border-cyan-400/50 transition-all duration-300 overflow-hidden cursor-pointer">
                  {/* Project preview will go here */}
                  <div className="p-4 text-white">
                    <h3 className="text-lg font-bold mb-2">{project.title}</h3>
                    <p className="text-sm text-white/60">{project.description}</p>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-black/90 p-8 rounded-lg max-w-4xl w-full mx-4"
              onClick={e => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold mb-4 text-white">{selectedProject.title}</h2>
              <div className="aspect-video bg-black/50 rounded-lg mb-4">
                {/* Project viewer will go here */}
                {selectedProject.model && (
                  <iframe
                    src={selectedProject.model}
                    className="w-full h-full rounded-lg"
                    title={selectedProject.title}
                  />
                )}
              </div>
              <p className="text-white/80">{selectedProject.description}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}