
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  ExternalLink,
  Github,
  Boxes,
} from 'lucide-react'

const PROJECTS = [
  {
    id: 1,
    title: 'Hebaragi Consultancy',
    description:
      'A study-abroad and language-test-preparation platform featuring educational resources, news updates, and an admin dashboard for managing website content and advertisements.',
    tech_stack: ['React', 'Django', 'PostgreSQL', 'Tailwind CSS'],
    live_url: 'https://www.hebaragiconsultancy.com',
    github_url: '',
    featured: true,
  },
  {
    id: 2,
    title: 'Aastha Nature Cure Clinic',
    description:
      'A modern clinic website featuring online appointment booking, service information, and an intuitive user experience. Built with Next.js and Django REST API.',
    tech_stack: [
      'Next.js',
      'React',
      'Django REST Framework',
      'PostgreSQL',
      'Tailwind CSS',
    ],
    live_url: 'https://www.aasthanaturecureclinic.com.np',
    github_url: '',
    featured: true,
  },
  {
    id: 3,
    title: 'Nippon Medical',
    description:
      'A responsive business website designed to showcase company information, services, and a professional online presence across desktop and mobile devices.',
    tech_stack: ['React', 'JavaScript', 'CSS3', 'Responsive Design'],
    live_url: 'https://www.nippon-medical.com.np',
    github_url: '',
    featured: false,
  },
  {
    id: 4,
    title: 'Prime Root Education',
    description:
      'An educational institute website providing information about courses, educational programs, student enrollment, and institutional services.',
    tech_stack: ['HTML5', 'CSS3', 'JavaScript', 'Django', 'PostgreSQL'],
    live_url: 'https://www.primeroot.edu.np',
    github_url: '',
    featured: true,
  },
  {
    id: 5,
    title: 'Nirmal Raj Basnet Portfolio',
    description:
      'A personal portfolio website for a Korean language instructor, featuring a modern interface, engaging Framer Motion animations, and professional profile information.',
    tech_stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    live_url: 'https://nirmalrajbasnet.com.np',
    github_url: '',
    featured: false,
  },
  {
    id: 6,
    title: 'Success Boys Hostel',
    description:
      'A modern student accommodation website built to showcase hostel facilities, accommodation information, and services with a responsive user interface.',
    tech_stack: ['Next.js', 'React', 'Tailwind CSS', 'JavaScript'],
    live_url: 'https://shostel.vercel.app',
    github_url: '',
    featured: false,
  },
  {
    id: 7,
    title: 'Personal Portfolio Website',
    description:
      'A modern animated developer portfolio built with React and Vite, featuring a Django REST API backend, dynamic project loading, scroll animations, and a contact form.',
    tech_stack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'Django',
      'PostgreSQL',
    ],
    live_url: 'https://tilakmahata.com.np/',
    github_url: '',
    featured: true,
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.12,
    },
  }),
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

      {/* Hover overlay */}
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

        {/* Project title */}
        <h3 className="font-display font-semibold text-lg text-text-primary mb-2 group-hover:gradient-text transition-all duration-300">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-text-secondary text-sm leading-relaxed flex-1 mb-4">
          {project.description}
        </p>

        {/* Technology stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech_stack.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>

        {/* Project links */}
        <div className="flex items-center gap-3 mt-auto">
          <a
  href={project.live_url}
  target="_blank"
  rel="noopener noreferrer"
  onClick={() => console.log('Opening:', project.live_url)}
  className="relative z-20 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-cyan hover:text-white bg-accent-cyan/10 hover:bg-accent-cyan/20 border border-accent-cyan/25 px-3 py-1.5 rounded-lg transition-all duration-200 cursor-pointer"
>
  <ExternalLink size={13} />
  Live Demo
</a>

          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-text-primary bg-surface/60 hover:bg-surface border border-border hover:border-text-muted px-3 py-1.5 rounded-lg transition-all duration-200"
            >
              <Github size={13} />
              Source
            </a>
          )}

          {!project.live_url && !project.github_url && (
            <span className="text-text-muted text-xs font-mono italic">
              Links coming soon
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.05,
  })

  return (
    <section id="projects" ref={ref} className="section-pad relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section heading */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          custom={0}
          className="text-accent-cyan text-xs font-mono uppercase tracking-widest mb-3 text-center"
        >
          — What I've Built
        </motion.p>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          custom={1}
          className="font-display font-bold text-3xl md:text-5xl text-center mb-14"
        >
          My <span className="gradient-text">Projects</span>
        </motion.h2>

        {/* Projects grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i + 2}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
