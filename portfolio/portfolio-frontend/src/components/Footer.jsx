import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Heart } from 'lucide-react'

// TODO: Replace with your actual info
const GITHUB_URL = 'https://github.com/tilakmahata1'
const LINKEDIN_URL = 'https://www.linkedin.com/in/tilak-mahata-395716252/'
const EMAIL = 'mahatatluck@gmail.com'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-border/50 bg-surface/30">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <a href="#" className="font-display font-bold text-xl tracking-tight">
              <span className="gradient-text">&lt;</span>
              <span className="text-text-primary"> Dev </span>
              <span className="gradient-text">/&gt;</span>
            </a>
            {/* TODO: Replace with your tagline */}
            <p className="text-text-muted text-xs font-mono">Building the web, one component at a time.</p>
          </div>

          {/* Nav */}
          <nav>
            <ul className="flex flex-wrap justify-center gap-4">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <a href={link.href} className="text-text-muted hover:text-text-primary text-xs transition-colors duration-200">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="w-9 h-9 rounded-xl glass-card border border-border flex items-center justify-center text-text-muted hover:text-accent-cyan hover:border-accent-cyan/30 transition-all duration-200"
              aria-label="Email"
            >
              <Mail size={15} />
            </a>
            <a
              href={GITHUB_URL} target="_blank" rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl glass-card border border-border flex items-center justify-center text-text-muted hover:text-text-primary hover:border-text-muted/40 transition-all duration-200"
              aria-label="GitHub"
            >
              <Github size={15} />
            </a>
            <a
              href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl glass-card border border-border flex items-center justify-center text-text-muted hover:text-accent-blue hover:border-accent-blue/30 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin size={15} />
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-2 text-text-muted text-xs">
          {/* TODO: Replace with your actual name */}
          <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
          <p className="flex items-center gap-1.5 font-mono">
            Made with <Heart size={12} className="text-red-400 fill-red-400" /> using React &amp; Django
          </p>
        </div>
      </div>
    </footer>
  )
}
