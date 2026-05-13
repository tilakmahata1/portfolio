import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Github, Linkedin, Download, ArrowDown } from 'lucide-react'


// TODO: Replace with your actual social links and resume URL
const GITHUB_URL = 'https://github.com/tilakmahata1'
const LINKEDIN_URL = 'https://www.linkedin.com/in/tilak-mahata-395716252/'
const RESUME_URL = '/tilak resume.pdf' // Place your resume PDF in the public/ folder

export default function Hero() {
  const canvasRef = useRef(null)

  /* ── Particle canvas background ───────────────────── */
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    class Particle {
      constructor() { this.reset() }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 1.5 + 0.5
        this.speedX = (Math.random() - 0.5) * 0.4
        this.speedY = (Math.random() - 0.5) * 0.4
        this.alpha = Math.random() * 0.5 + 0.1
        this.color = Math.random() > 0.6 ? '#00e5ff' : '#3b82f6'
      }
      update() {
        this.x += this.speedX
        this.y += this.speedY
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset()
      }
      draw() {
        ctx.save()
        ctx.globalAlpha = this.alpha
        ctx.fillStyle = this.color
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
    }

    const init = () => {
      resize()
      particles = Array.from({ length: 120 }, () => new Particle())
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 100) {
            ctx.save()
            ctx.globalAlpha = (1 - dist / 100) * 0.12
            ctx.strokeStyle = '#00e5ff'
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
            ctx.restore()
          }
        }
        particles[i].update()
        particles[i].draw()
      }
      animId = requestAnimationFrame(animate)
    }

    init()
    animate()
    window.addEventListener('resize', init)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', init)
    }
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Canvas particles */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-60" />

      {/* Radial glow at top */}
      <div className="absolute inset-x-0 top-0 h-[60vh] bg-gradient-radial from-accent-cyan/12 via-transparent to-transparent z-0" />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-30 z-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full glass-card border border-accent-cyan/20 text-accent-cyan text-xs font-mono"
        >
          <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse-slow" />
          Available for freelance &amp; full-time roles
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl tracking-tight leading-none mb-4"
        >
          {/* TODO: Replace with your actual name */}
          <span className="text-text-primary">TILAK</span>{' '}
          <span className="gradient-text">MAHATA</span>
        </motion.h1>

        {/* Typewriter roles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-xl md:text-3xl font-body font-light text-text-secondary mb-6 h-10"
        >
          <span className="text-text-secondary">I&apos;m a </span>
          <TypeAnimation
            sequence={[
              'Full Stack Developer', 2000,
              'Web Designer', 2000,
              'React Developer', 2000,
              'Django Developer', 2000,
              
            ]}
            wrapper="span"
            repeat={Infinity}
            className="gradient-text-warm font-semibold"
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="max-w-xl mx-auto text-text-secondary text-base md:text-lg mb-10 leading-relaxed"
        >
          {/* TODO: Replace with your actual tagline */}
          Building fast, accessible, and beautiful web experiences — from pixel-perfect UIs to robust APIs.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-blue text-bg font-semibold text-sm shadow-glow-cyan hover:shadow-glow-blue transition-all duration-300 hover:scale-105 active:scale-95"
          >
            View My Work
            <ArrowDown size={16} className="group-hover:translate-y-1 transition-transform" />
          </a>
          <a
            href={RESUME_URL}
            download
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl glass-card border border-border hover:border-accent-cyan/40 text-text-primary font-semibold text-sm hover:text-accent-cyan transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <Download size={16} />
            Download CV
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="flex items-center justify-center gap-4"
        >
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-text-muted hover:text-text-primary text-sm transition-colors duration-200"
          >
            <Github size={18} /> GitHub
          </a>
          <span className="text-border">|</span>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-text-muted hover:text-text-primary text-sm transition-colors duration-200"
          >
            <Linkedin size={18} /> LinkedIn
          </a>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-text-muted text-xs"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={18} />
        </motion.div>
        <span>Scroll</span>
      </motion.div>
    </section>
  )
}
