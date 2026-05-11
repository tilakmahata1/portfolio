import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { GraduationCap, Code2, Palette, Download } from 'lucide-react'

// TODO: Replace with your actual profile image URL
const PROFILE_IMAGE = null // e.g. '/profile.jpg' or a URL
const RESUME_URL = '/resume.pdf'

const highlights = [
  { icon: GraduationCap, label: 'BCA Graduate', sub: 'Bachelor in Computer Applications' },
  { icon: Code2, label: 'Full Stack Dev', sub: 'React · Django · REST APIs' },
  { icon: Palette, label: 'Web Designer', sub: 'UI/UX · Tailwind · Figma' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' } }),
}

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section id="about" ref={ref} className="section-pad relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <motion.p
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0}
          className="text-accent-cyan text-xs font-mono uppercase tracking-widest mb-3 text-center"
        >
          — Who I Am
        </motion.p>

        <motion.h2
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={1}
          className="font-display font-bold text-3xl md:text-5xl text-center mb-14"
        >
          About <span className="gradient-text">Me</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile image */}
          <motion.div
            variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={2}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Glowing ring */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent-cyan via-accent-blue to-accent-violet blur-lg opacity-30 scale-105" />
              <div className="relative w-64 h-72 md:w-80 md:h-96 rounded-2xl overflow-hidden border border-border glass-card flex items-center justify-center">
                {PROFILE_IMAGE ? (
                  <img src={PROFILE_IMAGE} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  /* Placeholder avatar */
                  <div className="flex flex-col items-center gap-3 text-text-muted">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-cyan/20 to-accent-blue/20 border border-border flex items-center justify-center">
                      <span className="font-display font-bold text-3xl gradient-text">YN</span>
                      {/* TODO: Replace 'YN' with your initials */}
                    </div>
                    <span className="text-xs font-mono text-text-muted">
                      {/* TODO: Place your profile photo as /public/profile.jpg */}
                      profile.jpg
                    </span>
                  </div>
                )}
              </div>
              {/* Decorative floating badge */}
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -right-4 glass-card border border-accent-cyan/25 rounded-xl px-4 py-2 text-xs font-mono"
              >
                <span className="text-accent-cyan">2+</span>
                <span className="text-text-secondary ml-1">yrs experience</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Bio content */}
          <div className="flex flex-col gap-6">
            <motion.div
              variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={3}
              className="glass-card rounded-2xl p-6 border border-border"
            >
              <h3 className="font-display font-semibold text-lg text-text-primary mb-3">
                {/* TODO: Replace with your actual name */}
                Hi, I&apos;m <span className="gradient-text">Your Name</span> 👋
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-3">
                {/* TODO: Replace with your actual bio */}
                A passionate Full Stack Web Developer and Designer based in Nepal, holding a
                <strong className="text-text-primary"> Bachelor of Computer Applications (BCA)</strong> degree.
                I specialize in crafting high-quality web applications — from sleek, responsive frontends
                to reliable, scalable backends.
              </p>
              <p className="text-text-secondary text-sm leading-relaxed">
                I&apos;ve completed a comprehensive <strong className="text-text-primary">Full Stack Development</strong> program
                and a dedicated <strong className="text-text-primary">Web Designing</strong> program, and have
                shipped real-world projects including{' '}
                <a href="https://primeroot.edu.np" target="_blank" rel="noopener noreferrer"
                  className="text-accent-cyan hover:underline">primeroot.edu.np</a>.
                I thrive on turning complex problems into elegant digital solutions.
              </p>
            </motion.div>

            {/* Highlight chips */}
            <motion.div
              variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={4}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3"
            >
              {highlights.map(({ icon: Icon, label, sub }) => (
                <div
                  key={label}
                  className="border-glow glass-card rounded-xl p-4 border border-border hover:border-accent-cyan/30 transition-colors duration-300 group"
                >
                  <Icon size={20} className="text-accent-cyan mb-2" />
                  <p className="text-text-primary text-sm font-semibold">{label}</p>
                  <p className="text-text-muted text-xs mt-0.5">{sub}</p>
                </div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={5}
            >
              <a
                href={RESUME_URL}
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan text-sm font-semibold hover:bg-accent-cyan/20 transition-all duration-200"
              >
                <Download size={16} />
                Download Resume
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
