"use client"

import { motion } from "framer-motion"
import Link from "next/link"

interface ProjectCardProps {
  title: string
  description: string
  image: string
  tags: string[]
  github?: string
  demo?: string
}

export default function ProjectCard({ title, description, image, tags, github, demo }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden rounded-lg bg-card border border-border glow-effect-hover"
    >
      <div className="relative h-48 overflow-hidden bg-muted">
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-foreground/70 text-sm mb-4">{description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs rounded-full bg-primary/20 text-primary border border-primary/30"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-3">
          {github && (
            <Link
              href={github}
              target="_blank"
              className="flex-1 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-center text-sm font-medium"
            >
              GitHub
            </Link>
          )}
          {demo && (
            <Link
              href={demo}
              target="_blank"
              className="flex-1 px-4 py-2 rounded-lg border border-primary text-primary hover:bg-primary/10 transition-colors text-center text-sm font-medium"
            >
              Live Demo
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  )
}
