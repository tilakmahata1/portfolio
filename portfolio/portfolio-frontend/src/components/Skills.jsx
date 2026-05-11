import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/* ── Skill data ──────────────────────────────────────── */
// Using devicons CDN for logos
const DEVICON = (name) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`

const skillCategories = [
  {
    label: 'Frontend',
    color: 'from-accent-cyan/20 to-accent-blue/5',
    border: 'border-accent-cyan/20',
    dot: 'bg-accent-cyan',
    skills: [
      { name: 'React', icon: DEVICON('react') },
      { name: 'JavaScript', icon: DEVICON('javascript') },
      { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original-wordmark.svg' },
      { name: 'HTML5', icon: DEVICON('html5') },
      { name: 'CSS3', icon: DEVICON('css3') },
      { name: 'Tailwind', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg' },
    ],
  },
  {
    label: 'Backend',
    color: 'from-accent-blue/20 to-accent-violet/5',
    border: 'border-accent-blue/20',
    dot: 'bg-accent-blue',
    skills: [
      { name: 'Python', icon: DEVICON('python') },
      { name: 'Django', icon: DEVICON('django') },
      { name: 'REST API', icon: null },
      { name: 'PostgreSQL', icon: DEVICON('postgresql') },
      { name: 'SQLite', icon: DEVICON('sqlite') },
      { name: 'Node.js', icon: DEVICON('nodejs') },
    ],
  },
  {
    label: 'Tools & More',
    color: 'from-accent-violet/20 to-accent-cyan/5',
    border: 'border-accent-violet/20',
    dot: 'bg-accent-violet',
    skills: [
      { name: 'Git', icon: DEVICON('git') },
      { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
      { name: 'Vite', icon: 'https://vitejs.dev/logo.svg' },
      { name: 'VS Code', icon: DEVICON('vscode') },
      { name: 'Figma', icon: DEVICON('figma') },
      { name: 'Linux', icon: DEVICON('linux') },
    ],
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
}

function SkillCard({ name, icon }) {
  return (
    <motion.div
      whileHover={{ scale: 1.06, y: -4 }}
      whileTap={{ scale: 0.97 }}
      className="border-glow flex flex-col items-center gap-2.5 p-4 rounded-xl glass-card border border-border hover:border-accent-cyan/30 transition-colors duration-300 cursor-default group"
    >
      <div className="w-9 h-9 flex items-center justify-center">
        {icon ? (
          <img
            src={icon}
            alt={name}
            className="w-8 h-8 object-contain drop-shadow-sm group-hover:scale-110 transition-transform duration-300"
            loading="lazy"
            onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
          />
        ) : null}
        <div
          style={{ display: icon ? 'none' : 'flex' }}
          className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan/20 to-accent-blue/20 items-center justify-center text-accent-cyan text-xs font-mono font-bold"
        >
          {name.slice(0, 2).toUpperCase()}
        </div>
      </div>
      <span className="text-text-secondary text-xs font-medium group-hover:text-text-primary transition-colors">{name}</span>
    </motion.div>
  )
}

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="skills" ref={ref} className="section-pad relative">
      {/* Subtle horizontal rule */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.p
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0}
          className="text-accent-cyan text-xs font-mono uppercase tracking-widest mb-3 text-center"
        >
          — What I Work With
        </motion.p>
        <motion.h2
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={1}
          className="font-display font-bold text-3xl md:text-5xl text-center mb-14"
        >
          My <span className="gradient-text">Skills</span>
        </motion.h2>

        <div className="flex flex-col gap-8">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={ci + 2}
              className={`rounded-2xl p-6 bg-gradient-to-br ${cat.color} border ${cat.border}`}
            >
              <div className="flex items-center gap-2 mb-5">
                <span className={`w-2.5 h-2.5 rounded-full ${cat.dot}`} />
                <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-text-secondary">
                  {cat.label}
                </h3>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                {cat.skills.map((skill, si) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.35, delay: (ci + si) * 0.06 + 0.3 }}
                  >
                    <SkillCard {...skill} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
