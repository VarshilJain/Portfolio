"use client"

import { motion } from "framer-motion"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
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

export default function AboutPage() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "TypeScript",
    "Python",
    "Node.js",
    "Express",
    "MongoDB",
    "PostgreSQL",
    "Git",
    "REST APIs",
    "Framer Motion",
    "Firebase",
  ]

  const achievements = [
    "Completed internship at ABC Tech",
    "Winner of college-level hackathon",
    "Built 10+ projects from scratch",
    "Active open source contributor",
    "Published technical blog posts",
  ]

  return (
    <main className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          {/* Header */}
          <motion.div variants={itemVariants} className="mb-16">
            <h1 className="text-5xl font-bold mb-4">About Me</h1>
            <p className="text-xl text-foreground/70">Get to know me better and learn about my journey in tech.</p>
          </motion.div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Profile Image */}
            <motion.div variants={itemVariants} className="flex items-center justify-center">
              <div className="w-full max-w-sm aspect-square rounded-lg overflow-hidden bg-card border border-border glow-effect">
                <img src="/professional-headshot.png" alt="Varshil Jain" className="w-full h-full object-cover" />
              </div>
            </motion.div>

            {/* About Text */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-3">Hi there!</h2>
                <p className="text-foreground/80 leading-relaxed">
                  I'm Varshil Jain, an AI/ML Engineering student at DJ Sanghvi College of Engineering (2023–2027). I'm
                  passionate about building beautiful, functional web applications and intelligent AI solutions that
                  solve real-world problems.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-3">My Passion</h3>
                <p className="text-foreground/80 leading-relaxed">
                  I'm deeply interested in web development, artificial intelligence, data science, and cloud computing.
                  I love exploring new technologies and applying them to create innovative solutions.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-3">What I Do</h3>
                <p className="text-foreground/80 leading-relaxed">
                  I design and develop modern web applications using cutting-edge technologies. I focus on creating
                  user-friendly interfaces combined with robust backend systems that perform efficiently.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Skills Section */}
          <motion.div variants={itemVariants} className="mb-16">
            <h2 className="text-3xl font-bold mb-8">Skills & Technologies</h2>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 rounded-full bg-primary/20 text-primary border border-primary/30 font-medium"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Experience Section */}
          <motion.div variants={itemVariants} className="mb-16">
            <h2 className="text-3xl font-bold mb-8">Experience & Achievements</h2>
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 4 }}
                  className="p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors"
                >
                  <p className="text-foreground/80 flex items-center">
                    <span className="w-2 h-2 rounded-full bg-primary mr-3"></span>
                    {achievement}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education Section */}
          <motion.div variants={itemVariants} className="p-8 rounded-lg bg-card border border-border glow-effect">
            <h2 className="text-2xl font-bold mb-4">Education</h2>
            <div>
              <h3 className="text-xl font-semibold">B.Tech in AI/ML</h3>
              <p className="text-foreground/70">DJ Sanghvi College of Engineering • 2023 – 2027</p>
              <p className="text-foreground/60 mt-2">
                Focused on artificial intelligence, machine learning, deep learning, and data science.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </main>
  )
}
