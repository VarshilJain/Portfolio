"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home")
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const navItems = [
    { name: "Home", href: "/", id: "home" },
    { name: "Projects", href: "/projects", id: "projects" },
    { name: "Blog", href: "/blog", id: "blog" },
    { name: "About", href: "/about", id: "about" },
    { name: "Contact", href: "/contact", id: "contact" },
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-background/30 backdrop-blur-2xl border-b border-primary/30 shadow-2xl shadow-primary/20"
            : "bg-transparent"
        }`}
        style={{
          boxShadow: isScrolled
            ? `0 8px 32px rgba(16, 185, 129, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.1)`
            : "none",
        }}
      >
        <div
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-opacity duration-500"
          style={{ opacity: isScrolled ? 1 : 0 }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="relative group">
              <Link
                href="/"
                className="text-2xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent relative z-10"
              >
                VJ
              </Link>
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent blur-xl opacity-40 -z-10 rounded-full group-hover:opacity-60 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent blur-2xl opacity-20 -z-10 rounded-full" />
            </motion.div>

            <div className="hidden md:flex gap-4 items-center">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                  <Link
                    href={item.href}
                    className="relative px-6 py-3 text-foreground/80 hover:text-foreground transition-colors group rounded-xl"
                  >
                    <motion.div
                      className="absolute inset-0 bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
                      whileHover={{ scale: 1.05 }}
                    />
                    <span className="relative z-10 font-medium">{item.name}</span>

                    <motion.div
                      className="absolute bottom-1 left-2 h-0.5 bg-gradient-to-r from-primary to-accent shadow-lg shadow-primary/50 rounded-full"
                      initial={{ width: 0 }}
                      whileHover={{ width: "calc(100% - 16px)" }}
                      transition={{ duration: 0.3 }}
                    />
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="hidden md:block"
            ></motion.div>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-foreground relative z-50"
            >
              <motion.svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </motion.svg>
            </motion.button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: isMobileMenuOpen ? 1 : 0, height: isMobileMenuOpen ? "auto" : 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden bg-background/40 backdrop-blur-2xl border-t border-primary/30"
        >
          <div className="px-4 py-6 space-y-3">
            {navItems.map((item) => (
              <motion.div key={item.id} whileHover={{ x: 10 }} transition={{ duration: 0.2 }}>
                <Link
                  href={item.href}
                  className="block px-6 py-4 text-foreground/80 hover:text-foreground hover:bg-white/10 rounded-xl transition-colors backdrop-blur-lg border border-white/20"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="block w-full mt-4 px-6 py-4 bg-gradient-to-r from-primary to-accent text-background font-semibold rounded-xl text-center backdrop-blur-sm border border-white/20"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get In Touch
            </motion.a>
          </div>
        </motion.div>
      </motion.nav>

      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary opacity-0 pointer-events-none" />
    </>
  )
}
