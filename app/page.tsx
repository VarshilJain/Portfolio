"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import ProjectCard from "@/components/project-card"
import { ArrowRight, Sparkles, Brain, Code2, Zap } from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
}

const floatingVariants = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Number.POSITIVE_INFINITY,
      ease: "easeInOut",
    },
  },
}

export default function Home() {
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
  ]

  const skills = [
    { icon: Brain, label: "Machine Learning", color: "from-primary to-accent" },
    { icon: Code2, label: "Deep Learning", color: "from-accent to-primary" },
    { icon: Zap, label: "Full Stack Dev", color: "from-primary via-accent to-primary" },
  ]

  return (
    <main className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
          <div
            className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>

        <div className="max-w-6xl mx-auto">
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants} className="flex justify-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">AI/ML Student • DJ Sanghvi College (2023-2027)</span>
              </div>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-6xl sm:text-7xl lg:text-8xl font-bold mb-8 text-center leading-tight"
            >
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Varshil Jain
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-2xl sm:text-3xl font-semibold text-center text-foreground mb-6"
            >
              AI/ML Engineer & Full Stack Developer
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-foreground/70 mb-8 max-w-3xl mx-auto leading-relaxed text-center"
            >
              Passionate about building intelligent systems and beautiful web experiences. Specializing in machine
              learning, deep learning, and full-stack development. Currently exploring the intersection of AI and user
              experience design.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link
                href="/projects"
                className="group px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-background font-semibold hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Explore My Work
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  variants={floatingVariants}
                  animate="animate"
                  style={{ animationDelay: `${index * 0.2}s` }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card/50 border border-primary/20 backdrop-blur-sm hover:border-primary/50 transition-colors"
                >
                  <skill.icon className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-foreground">{skill.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Recent Projects Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-card/30 to-background">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-5xl font-bold mb-4">Featured Projects</h2>
            <p className="text-lg text-foreground/60">Showcasing my latest work in AI/ML and full-stack development.</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((project, index) => (
              <motion.div key={index} variants={itemVariants}>
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors font-semibold text-lg group"
            >
              View All Projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold mb-6">Let's Build Something Amazing</h2>
            <p className="text-xl text-foreground/70 mb-10 leading-relaxed">
              I'm always interested in collaborating on innovative AI/ML projects and exploring new opportunities in
              tech.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-background font-semibold hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300 group"
            >
              Start a Conversation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
