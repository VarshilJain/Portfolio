"use client"

import { motion } from "framer-motion"
import BlogCard from "@/components/blog-card"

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

export default function BlogPage() {
  const posts = [
    {
      title: "How I Built My Portfolio",
      excerpt:
        "A deep dive into the process of building a modern portfolio website with Next.js, Tailwind CSS, and Framer Motion.",
      date: "Jan 15, 2025",
      slug: "how-i-built-my-portfolio",
    },
    {
      title: "My First Hackathon Experience",
      excerpt: "Reflections on participating in my first hackathon, the challenges faced, and the lessons learned.",
      date: "Jan 10, 2025",
      slug: "first-hackathon-experience",
    },
    {
      title: "Why I Love Open Source",
      excerpt:
        "Exploring the benefits of contributing to open source projects and how it has shaped my development journey.",
      date: "Jan 5, 2025",
      slug: "why-i-love-open-source",
    },
    {
      title: "Getting Started with React Hooks",
      excerpt: "A comprehensive guide to understanding and using React Hooks in your projects.",
      date: "Dec 28, 2024",
      slug: "getting-started-with-react-hooks",
    },
    {
      title: "Web Performance Optimization Tips",
      excerpt: "Practical tips and techniques for optimizing web application performance.",
      date: "Dec 20, 2024",
      slug: "web-performance-optimization",
    },
    {
      title: "Understanding TypeScript Generics",
      excerpt: "A beginner-friendly introduction to TypeScript generics and how to use them effectively.",
      date: "Dec 15, 2024",
      slug: "understanding-typescript-generics",
    },
  ]

  return (
    <main className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">Blog</h1>
          <p className="text-xl text-foreground/70">
            Thoughts on web development, technology, and my journey as a CSE student.
          </p>
        </motion.div>

        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-4">
          {posts.map((post, index) => (
            <motion.div key={index} variants={itemVariants}>
              <BlogCard {...post} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </main>
  )
}
