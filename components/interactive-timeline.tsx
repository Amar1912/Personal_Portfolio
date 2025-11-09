"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Briefcase } from "lucide-react"

const timelineData = [
  {
    id: 1,
    year: "2025",
    title: "Flutter Development",
    company: "Ongoing Learning",
    location: "Aug 2025 – Present",
    description: "Cross-Platform App Development journey focusing on mobile applications.",
    technologies: ["Flutter", "Dart", "Firebase"],
    achievements: [
      "Learning Dart syntax and Flutter framework",
      "Building mobile UIs with widgets and state management",
      "Exploring Firebase and API integration"
    ],
  },
  {
    id: 2,
    year: "2025",
    title: "Excel & Python for Data Analytics",
    company: "Self Learning",
    location: "2025",
    description: "Data Handling & Visualization focusing on analytics tools.",
    technologies: ["Excel", "Python", "Pandas", "NumPy"],
    achievements: [
      "Practiced Excel formulas, charts, pivot tables",
      "Learned Python for data analysis",
      "Used Pandas & Matplotlib for visualization"
    ],
  },
  {
    id: 3,
    year: "2025",
    title: "Embedded Systems",
    company: "Hands-on Learning",
    location: "2025",
    description: "Hardware & IoT Concepts with Arduino.",
    technologies: ["Arduino", "C", "Electronics"],
    achievements: [
      "Programmed Arduino microcontrollers",
      "Worked with sensors (Ultrasonic, Gas, DHT)",
      "Built small IoT and automation projects"
    ],
  },
  {
    id: 4,
    year: "2024",
    title: "30-Day DSA Challenge",
    company: "Self Practice",
    location: "May 2024",
    description: "Data Structures & Algorithms intensive practice.",
    technologies: ["C", "C++", "DSA Basics"],
    achievements: [
      "Solved 1 problem daily for 30 days",
      "Covered arrays, stacks, queues, linked lists",
      "Improved logic, debugging, and optimization skills"
    ],
  },
  {
    id: 5,
    year: "2024",
    title: "Full Stack Intern",
    company: "1Stop.ai",
    location: "Mar – Apr 2024",
    description: "PHP & SQL Projects in professional environment.",
    technologies: ["PHP", "SQL", "HTML", "CSS"],
    achievements: [
      "Developed backend modules and dashboards",
      "Worked with authentication and CRUD systems",
      "Collaborated using Git and documentation"
    ],
  },
  {
    id: 6,
    year: "2024",
    title: "Frontend Framework",
    company: "Practice & Exploration",
    location: "2024",
    description: "Component-based UI Development with React.js",
    technologies: ["React.js", "JavaScript"],
    achievements: [
      "Learned JSX and component structure",
      "Implemented props, state, and events",
      "Built small dynamic React interfaces"
    ],
  },
  {
    id: 7,
    year: "2024",
    title: "Backend Development",
    company: "Self Learning",
    location: "2024",
    description: "Server-side Logic & Databases with PHP & SQL",
    technologies: ["PHP", "SQL", "MySQL"],
    achievements: [
      "Learned PHP syntax and database connectivity",
      "Implemented CRUD operations with MySQL",
      "Created login and data management modules"
    ],
  },
  {
    id: 8,
    year: "2023",
    title: "Frontend Foundations",
    company: "Self Learning",
    location: "2023",
    description: "Core web development fundamentals.",
    technologies: ["HTML", "CSS", "JavaScript"],
    achievements: [
      "Learned core web structure and styling",
      "Built small UI projects and responsive layouts",
      "Practiced DOM manipulation and interactivity"
    ],
  },
]

export default function InteractiveTimeline() {
  const [selectedItem, setSelectedItem] = useState<number | null>(null)
  const [showAll, setShowAll] = useState(false)

  const visibleItems = showAll ? timelineData : timelineData.slice(0, 3)

  return (
    <div className="relative">
      {/* Timeline Line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-400 to-purple-400 rounded-full" />

      <div className="space-y-12">
        {visibleItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
          >
            {/* Content Card */}
            <div className={`w-5/12 ${index % 2 === 0 ? "pr-8" : "pl-8"}`}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedItem(selectedItem === item.id ? null : item.id)}
                className="cursor-pointer"
              >
                <Card className="glass-morphism border-white/20 hover:border-cyan-400/50 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="h-4 w-4 text-cyan-400" />
                      <span className="text-cyan-400 font-semibold">{item.year}</span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>

                    <div className="flex items-center gap-2 mb-3">
                      <Briefcase className="h-4 w-4 text-purple-400" />
                      <span className="text-white/80">{item.company}</span>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <MapPin className="h-4 w-4 text-green-400" />
                      <span className="text-white/60">{item.location}</span>
                    </div>

                    <p className="text-white/70 mb-4">{item.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="bg-white/10 text-white">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Timeline Node */}
            <div className="relative z-10">
              <motion.div
                whileHover={{ scale: 1.2 }}
                className="w-6 h-6 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full border-4 border-black shadow-lg"
              />
            </div>

            {/* Spacer */}
            <div className="w-5/12" />
          </motion.div>
        ))}
      </div>

      {/* Explore More/Read Less Button */}
      {timelineData.length > 3 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center mt-16"
        >
          <button
            onClick={() => setShowAll(!showAll)}
            className="glass-morphism px-8 py-4 rounded-lg border border-cyan-400/50 hover:border-cyan-300 
              text-white font-semibold text-lg transition-all duration-300
              hover:animate-glow hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/20
              bg-gradient-to-r from-cyan-500/10 to-purple-500/10
              backdrop-blur-sm
              flex items-center gap-2"
          >
            {showAll ? (
              <>
                Show Less Journey 
                <motion.span
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 180 }}
                  transition={{ duration: 0.3 }}
                >
                  ↑
                </motion.span>
              </>
            ) : (
              <>
                Explore More Journey 
                <motion.span
                  initial={{ y: 0 }}
                  animate={{ y: [0, 3, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  ✨
                </motion.span>
              </>
            )}
          </button>
        </motion.div>
      )}

      {/* Expanded Details Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-morphism rounded-lg p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            >
              {(() => {
                const item = timelineData.find((i) => i.id === selectedItem)
                if (!item) return null

                return (
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                    <p className="text-white/80 mb-6">{item.description}</p>

                    <h4 className="text-lg font-semibold text-cyan-400 mb-3">Key Achievements:</h4>
                    <ul className="space-y-2 mb-6">
                      {item.achievements.map((achievement, i) => (
                        <li key={i} className="text-white/70 flex items-center">
                          <span className="w-2 h-2 bg-purple-400 rounded-full mr-3" />
                          {achievement}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="bg-white/10 text-white">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
