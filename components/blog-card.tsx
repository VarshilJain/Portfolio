"use client"

import { motion } from "framer-motion"
import Link from "next/link"

interface BlogCardProps {
  title: string
  excerpt: string
  date: string
  slug: string
}

export default function BlogCard({ title, excerpt, date, slug }: BlogCardProps) {
  return (
    <motion.article
      whileHover={{ x: 4 }}
      transition={{ duration: 0.3 }}
      className="group p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors glow-effect-hover"
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-bold group-hover:text-primary transition-colors flex-1">{title}</h3>
        <span className="text-xs text-foreground/50 whitespace-nowrap ml-4">{date}</span>
      </div>

      <p className="text-foreground/70 text-sm mb-4 line-clamp-2">{excerpt}</p>

      <Link
        href={`/blog/${slug}`}
        className="inline-flex items-center text-primary hover:text-accent transition-colors text-sm font-medium"
      >
        Read More
        <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
      </Link>
    </motion.article>
  )
}
