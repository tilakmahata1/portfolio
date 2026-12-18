import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, ExternalLink } from 'lucide-react'

// TODO: Replace all placeholder certifications with your actual ones
const certifications = [
  {
    title: 'Full Stack Web Development',
    issuer: 'Dursikshya Education Network / Platform', // TODO: Replace
    date: '2023',
    credentialUrl: '#', // TODO: Replace with actual credential URL
    badge: '🎓',
  },
  {
    title: 'Web Designing Certificate',
    issuer: 'IT Training Nepal / Platform', // TODO: Replace
    date: '2022',
    credentialUrl: '#',
    badge: '🎨',
  },
  {
    title: 'React — The Complete Guide',
    issuer: 'Udemy / Coursera', // TODO: Replace
    date: '2023',
    credentialUrl: '#',
    badge: '⚛️',
  },
  {
    title: 'Python & Django REST APIs',
    issuer: 'Udemy / Coursera', // TODO: Replace
    date: '2023',
    credentialUrl: '#',
    badge: '🐍',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
}

export default function Certifications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="certifications" ref={ref} className="section-pad relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-accent-cyan text-xs font-mono uppercase tracking-widest mb-3 text-center"
        >
          — Credentials
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display font-bold text-3xl md:text-5xl text-center mb-14"
        >
          <span className="gradient-text">Certifications</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={i}
              whileHover={{ y: -6, scale: 1.02 }}
              className="border-glow group glass-card rounded-2xl border border-border p-5 flex flex-col gap-3 hover:border-accent-cyan/30 hover:shadow-glow-cyan transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <span className="text-3xl">{cert.badge}</span>
                <Award size={16} className="text-text-muted group-hover:text-accent-cyan transition-colors" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-sm text-text-primary leading-snug mb-1">
                  {cert.title}
                </h3>
                <p className="text-text-muted text-xs">{cert.issuer}</p>
              </div>
              <div className="flex items-center justify-between mt-auto pt-2 border-t border-border">
                <span className="text-xs font-mono text-text-muted">{cert.date}</span>
                {cert.credentialUrl && cert.credentialUrl !== '#' && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-cyan hover:text-white text-xs flex items-center gap-1 transition-colors"
                  >
                    View <ExternalLink size={11} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
