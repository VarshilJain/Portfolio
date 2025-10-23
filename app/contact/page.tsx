"use client"

import type React from "react"

import { useEffect, useState } from "react"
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

type Contact = {
  id: number
  name: string
  email: string
  subject: string
  message: string
  createdAt: string
  updatedAt: string
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [editId, setEditId] = useState<number | null>(null)
  const [apiError, setApiError] = useState<string | null>(null)

  const loadContacts = async () => {
    try {
      setLoading(true)
      const res = await fetch("/api/contacts", { cache: "no-store" })
      if (!res.ok) throw new Error("Failed to load contacts")
      const data: Contact[] = await res.json()
      setContacts(data)
    } catch (err) {
      setApiError("Failed to load contacts")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadContacts()
  }, [])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required"
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required"
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    try {
      setApiError(null)
      const endpoint = editId ? `/api/contacts/${editId}` : "/api/contacts"
      const method = editId ? "PUT" : "POST"
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}))
        throw new Error(errBody?.error || "Request failed")
      }
      setSubmitted(true)
      setFormData({ name: "", email: "", subject: "", message: "" })
      setEditId(null)
      await loadContacts()
      setTimeout(() => setSubmitted(false), 4000)
    } catch (err: unknown) {
      setApiError(err instanceof Error ? err.message : "Something went wrong")
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const startEdit = (contact: Contact) => {
    setFormData({
      name: contact.name,
      email: contact.email,
      subject: contact.subject,
      message: contact.message,
    })
    setEditId(contact.id)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const cancelEdit = () => {
    setEditId(null)
    setFormData({ name: "", email: "", subject: "", message: "" })
  }

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`/api/contacts/${id}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Failed to delete")
      await loadContacts()
    } catch (err) {
      setApiError("Failed to delete contact")
    }
  }

  const socialLinks = [
    { name: "LinkedIn", href: "#", icon: "💼" },
    { name: "GitHub", href: "#", icon: "🔗" },
    { name: "Twitter", href: "#", icon: "𝕏" },
    { name: "Email", href: "mailto:varshil@example.com", icon: "✉️" },
  ]

  return (
    <main className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4">Let's Connect</h1>
            <p className="text-xl text-foreground/70">
              Have a question or want to work together? I'd love to hear from you.
            </p>\
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg bg-card border transition-colors focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.name ? "border-destructive" : "border-border"
                    }`}
                    placeholder="Your name"
                  />
                  {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg bg-card border transition-colors focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.email ? "border-destructive" : "border-border"
                    }`}
                    placeholder="your@email.com"
                  />
                  {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg bg-card border transition-colors focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.subject ? "border-destructive" : "border-border"
                    }`}
                    placeholder="What is this about?"
                  />
                  {errors.subject && <p className="text-destructive text-sm mt-1">{errors.subject}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`w-full px-4 py-3 rounded-lg bg-card border transition-colors focus:outline-none focus:ring-2 focus:ring-primary resize-none ${
                      errors.message ? "border-destructive" : "border-border"
                    }`}
                    placeholder="Your message..."
                  />
                  {errors.message && <p className="text-destructive text-sm mt-1">{errors.message}</p>}
                </div>

                {apiError && <p className="text-destructive text-sm">{apiError}</p>}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all"
                >
                  {editId ? "Update Message" : "Send Message"}
                </motion.button>

                {editId && (
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="w-full px-6 py-3 rounded-lg border border-border text-foreground hover:bg-muted/30 transition-all"
                  >
                    Cancel Edit
                  </button>
                )}

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-lg bg-primary/20 border border-primary/30 text-primary"
                  >
                    Thank you! I'll get back to you soon.
                  </motion.div>
                )}
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="p-6 rounded-lg bg-card border border-border glow-effect">
                <h3 className="text-lg font-bold mb-2">Email</h3>
                <a href="mailto:varshil@example.com" className="text-primary hover:text-accent transition-colors">
                  varshil@example.com
                </a>
              </div>

              <div className="p-6 rounded-lg bg-card border border-border glow-effect">
                <h3 className="text-lg font-bold mb-4">Connect With Me</h3>
                <div className="flex gap-4">
                  {socialLinks.map((link) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2 }}
                      className="text-3xl hover:text-primary transition-colors"
                      title={link.name}
                    >
                      {link.icon}
                    </motion.a>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-lg bg-card border border-border glow-effect">
                <h3 className="text-lg font-bold mb-2">Response Time</h3>
                <p className="text-foreground/70">
                  I typically respond to messages within 24-48 hours. Looking forward to connecting with you!
                </p>
              </div>

              {/* Submissions List */}
              <div className="p-6 rounded-lg bg-card border border-border glow-effect">
                <h3 className="text-lg font-bold mb-4">Submissions</h3>
                {loading ? (
                  <p className="text-foreground/70">Loading...</p>
                ) : contacts.length === 0 ? (
                  <p className="text-foreground/70">No submissions yet.</p>
                ) : (
                  <ul className="space-y-4">
                    {contacts.map((c) => (
                      <li key={c.id} className="border border-border rounded-md p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-1">
                            <p className="font-semibold">{c.name} <span className="text-foreground/60">({c.email})</span></p>
                            <p className="text-sm text-foreground/80">{c.subject}</p>
                            <p className="text-sm text-foreground/70 break-words">{c.message}</p>
                          </div>
                          <div className="flex gap-2 shrink-0">
                            <button
                              onClick={() => startEdit(c)}
                              className="px-3 py-2 rounded-md border border-border hover:bg-muted/30 transition-colors"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(c.id)}
                              className="px-3 py-2 rounded-md bg-destructive text-destructive-foreground hover:opacity-90 transition-opacity"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
