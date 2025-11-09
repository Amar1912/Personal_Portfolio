"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import ProjectFilter from "@/components/project-filter"
import ProjectCard from "@/components/project-card"

const projects = [
  {
    id: "gym-web",
    title: "Gym Web",
    description: "A responsive gym website demo showcasing classes, trainers and booking flow.",
    technologies: ["HTML", "CSS", "JavaScript"],
    category: "frontend",
    githubUrl: "",
    liveUrl: "/projects/gym-web/",
  },
  {
    id: "alice",
    title: "Alice in Wonderland",
    description: "3D creative piece and scene gallery.",
    technologies: ["Three.js", "Blender"],
    category: "frontend",
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "roblox-accessories",
    title: "Dope accessories in Roblox",
    description: "Custom accessories and models made for Roblox.",
    technologies: ["3D Modeling"],
    category: "frontend",
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "open-source-1",
    title: "Open Source Tool",
    description: "Utility library and CLI for developer tooling.",
    technologies: ["TypeScript", "Node.js"],
    category: "opensource",
    githubUrl: "",
    liveUrl: "",
  },
]

export default function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all")

  const filtered =
    selectedFilter === "all" ? projects : projects.filter((p) => p.category === selectedFilter)

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 liquid-gradient font-sora">Projects</h2>
          <p className="text-lg text-white/80 max-w-3xl mx-auto">
            Selected projects across web, 3D and open-source work.
          </p>
        </motion.div>

        <div className="mb-8">
          <ProjectFilter selectedFilter={selectedFilter} onFilterChange={setSelectedFilter} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, index) => (
            <ProjectCard
              key={project.id}
              index={index}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              githubUrl={project.githubUrl}
              liveUrl={project.liveUrl}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
