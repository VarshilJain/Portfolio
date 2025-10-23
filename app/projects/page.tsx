"use client"

import { motion } from "framer-motion"
import ProjectCard from "@/components/project-card"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
}

export default function ProjectsPage() {
  const projects = [
    {
      title: "Personal Portfolio Website",
      description: "A modern, responsive portfolio built with Next.js and Tailwind CSS featuring smooth animations.",
      image: "/portfolio-website-showcase.png",
      tags: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
      github: "#",
      demo: "#",
    },
    {
      title: "Weather App",
      description: "Real-time weather application with location-based forecasts and beautiful UI.",
      image: "/weather-app-interface.png",
      tags: ["React", "API", "JavaScript", "CSS"],
      github: "#",
      demo: "#",
    },
    {
      title: "AI Chatbot",
      description: "Intelligent chatbot powered by AI with natural language processing capabilities.",
      image: "/ai-chatbot.png",
      tags: ["Python", "AI", "NLP", "React"],
      github: "#",
      demo: "#",
    },
    {
      title: "College Management System",
      description: "Full-stack application for managing college operations and student records.",
      image: "/college-management-system.jpg",
      tags: ["React", "Node.js", "MongoDB", "Express"],
      github: "#",
      demo: "#",
    },
    {
      title: "E-Commerce Platform",
      description: "Complete e-commerce solution with product catalog, cart, and checkout.",
      image: "/ecommerce-platform-concept.png",
      tags: ["Next.js", "Stripe", "Tailwind CSS", "PostgreSQL"],
      github: "#",
      demo: "#",
    },
    {
      title: "Task Management App",
      description: "Collaborative task management tool with real-time updates and team features.",
      image: "/task-management-app-interface.png",
      tags: ["React", "Firebase", "Tailwind CSS", "TypeScript"],
      github: "#",
      demo: "#",
    },
  ]

  return (
    <main className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">My Projects</h1>
          <p className="text-xl text-foreground/70">
            A collection of projects I've built, showcasing my skills in web development, design, and problem-solving.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div key={index} variants={itemVariants}>
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </main>
  )
}
