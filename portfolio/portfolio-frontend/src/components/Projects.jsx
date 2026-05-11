import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github, Loader2, AlertCircle, Boxes } from 'lucide-react'
import { fetchProjects } from '../api/api'

/* Fallback data shown if API is unreachable */
const FALLBACK_PROJECTS = [
  {
    id: 1,
    title: 'PrimeRoot Education Platform',
    description: 'A full-featured educational website for PrimeRoot, offering course listings, student enrollment, and an admin dashboard. Designed for a seamless learning experience.',
    tech_stack: ['HTML5', 'CSS3', 'JavaScript', 'Django', 'PostgreSQL'],
    live_url: 'https://primeroot.edu.np',
    github_url: '',
    featured: true,
  },
  {
    id: 2,
    title: 'Personal Portfolio Website',
    description: 'A modern animated developer portfolio with React + Vite frontend and Django REST API backend. Features scroll animations, dynamic project loading, and a contact form.',
    tech_stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Django'],
    live_url: '',
    github_url: '',
    featured: true,
  },
  {
    id: 3,
    title: 'E-Commerce Store', // TODO: Replace with your actual project
    description: 'A responsive e-commerce web application with product listings, cart functionality, and secure checkout — including an admin panel for inventory management.',
    tech_stack: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    live_url: '',
    github_url: '',
    featured: false,
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.12 } }),
}

function ProjectCard({ project, index, inView }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      custom={index}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="border-glow group relative flex flex-col glass-card rounded-2xl border border-border overflow-hidden hover:border-accent-cyan/40 hover:shadow-glow-cyan transition-all duration-400"
    >
      {/* Top gradient bar */}
      <div className="h-1 w-full bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-violet" />

      {/* Overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <div className="p-6 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="p-2.5 rounded-xl bg-accent-cyan/10 border border-accent-cyan/20">
            <Boxes size={18} className="text-accent-cyan" />
          </div>
          {project.featured && (
            <span className="text-[10px] font-mono text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/20 px-2 py-0.5 rounded-full">
              Featured
            </span>
          )}
        </div>

        <h3 className="font-display font-semibold text-lg text-text-primary mb-2 group-hover:gradient-text transition-all duration-300">
          {project.title}
        </h3>
        <p className="text-text-secondary text-sm leading-relaxed flex-1 mb-4">
          {project.description}
        </p>

        {/* Tech stack tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {(project.tech_stack || []).map(tech => (
            <span key={tech} className="tag">{tech}</span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 mt-auto">
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-cyan hover:text-white bg-accent-cyan/10 hover:bg-accent-cyan/20 border border-accent-cyan/25 px-3 py-1.5 rounded-lg transition-all duration-200"
            >
              <ExternalLink size={13} /> Live Demo
            </a>
          )}
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-text-primary bg-surface/60 hover:bg-surface border border-border hover:border-text-muted px-3 py-1.5 rounded-lg transition-all duration-200"
            >
              <Github size={13} /> Source
            </a>
          )}
          {!project.live_url && !project.github_url && (
            <span className="text-text-muted text-xs font-mono italic">Links coming soon</span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

  useEffect(() => {
    let cancelled = false
    fetchProjects()
      .then(data => { if (!cancelled) setProjects(data) })
      .catch(() => {
        if (!cancelled) {
          setError('API unavailable — showing preview data.')
          setProjects(FALLBACK_PROJECTS)
        }
      })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [])

  return (
    <section id="projects" ref={ref} className="section-pad relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.p
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0}
          className="text-accent-cyan text-xs font-mono uppercase tracking-widest mb-3 text-center"
        >
          — What I&apos;ve Built
        </motion.p>
        <motion.h2
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={1}
          className="font-display font-bold text-3xl md:text-5xl text-center mb-14"
        >
          My <span className="gradient-text">Projects</span>
        </motion.h2>

        {/* Status messages */}
        <AnimatePresence>
          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex justify-center items-center gap-3 text-text-muted text-sm py-12"
            >
              <Loader2 size={18} className="animate-spin text-accent-cyan" />
              Loading projects…
            </motion.div>
          )}
          {error && !loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="flex items-center gap-2 justify-center text-amber-400/80 text-xs font-mono mb-8 bg-amber-400/5 border border-amber-400/20 rounded-xl px-4 py-3 max-w-md mx-auto"
            >
              <AlertCircle size={14} /> {error}
            </motion.div>
          )}
        </AnimatePresence>

        {!loading && projects.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i + 2} inView={inView} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
