import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { GraduationCap, BookOpen, Briefcase } from 'lucide-react'

// TODO: Replace with your actual experience/education data
const timeline = [
  {
    type: 'education',
    icon: GraduationCap,
    color: 'text-accent-cyan',
    bgColor: 'bg-accent-cyan/10',
    borderColor: 'border-accent-cyan/30',
    title: 'Bachelor of Computer Applications (BCA)',
    org: 'Your University / College', // TODO: Replace with your institution
    period: '2020 – 2024',            // TODO: Replace with actual years
    description:
      'Studied core computer science fundamentals including data structures, algorithms, databases, networking, and software engineering. Graduated with a strong academic record.', // TODO: Update
  },
  {
    type: 'program',
    icon: BookOpen,
    color: 'text-accent-blue',
    bgColor: 'bg-accent-blue/10',
    borderColor: 'border-accent-blue/30',
    title: 'Full Stack Development Program',
    org: 'Your Institute / Bootcamp', // TODO: Replace
    period: '2023',
    description:
      'Intensive program covering React.js, Node.js, Django, REST APIs, databases (PostgreSQL, SQLite), Git, and deployment. Built several real-world projects throughout the course.', // TODO: Update
  },
  {
    type: 'program',
    icon: BookOpen,
    color: 'text-accent-violet',
    bgColor: 'bg-accent-violet/10',
    borderColor: 'border-accent-violet/30',
    title: 'Web Designing Program',
    org: 'Your Institute / Bootcamp', // TODO: Replace
    period: '2022',
    description:
      'Focused on UI/UX principles, responsive design, Tailwind CSS, Figma, and visual hierarchy. Developed a strong aesthetic sense for creating user-friendly web interfaces.', // TODO: Update
  },
  {
    type: 'work',
    icon: Briefcase,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-400/10',
    borderColor: 'border-emerald-400/30',
    title: 'Freelance Web Developer', // TODO: Replace if needed
    org: 'Self-employed',
    period: '2023 – Present',
    description:
      'Delivered web development projects for clients including educational platforms and portfolio websites. Managed full-cycle development from requirements to deployment.', // TODO: Update
  },
]

const fadeUp = {
  hidden: { opacity: 0, x: -30 },
  visible: (i) => ({ opacity: 1, x: 0, transition: { duration: 0.5, delay: i * 0.12 } }),
}

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="experience" ref={ref} className="section-pad relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-3xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-accent-cyan text-xs font-mono uppercase tracking-widest mb-3 text-center"
        >
          — My Journey
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display font-bold text-3xl md:text-5xl text-center mb-16"
        >
          Experience &amp; <span className="gradient-text">Education</span>
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.3 }}
            style={{ originY: 0 }}
            className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan via-accent-blue to-accent-violet"
          />

          <div className="flex flex-col gap-10 pl-16">
            {timeline.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate={inView ? 'visible' : 'hidden'}
                  custom={i}
                  className="relative"
                >
                  {/* Dot on timeline */}
                  <div className={`absolute -left-[52px] w-10 h-10 rounded-xl ${item.bgColor} border ${item.borderColor} flex items-center justify-center`}>
                    <Icon size={16} className={item.color} />
                  </div>

                  <div className="glass-card rounded-2xl border border-border p-5 hover:border-accent-cyan/20 transition-colors duration-300">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <h3 className="font-display font-semibold text-base text-text-primary">{item.title}</h3>
                      <span className="text-xs font-mono text-text-muted bg-surface px-2 py-0.5 rounded-full border border-border whitespace-nowrap">
                        {item.period}
                      </span>
                    </div>
                    <p className={`text-xs font-medium mb-2 ${item.color}`}>{item.org}</p>
                    <p className="text-text-secondary text-sm leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
