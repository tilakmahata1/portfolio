import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

// TODO: Replace all testimonials with real ones from your clients/colleagues
const testimonials = [
  {
    name: 'Rohit Thapa',         // TODO: Replace
    role: 'CEO, Primeroot educations consultancy',   // TODO: Replace
    avatar: 'CN',
    text: 'Working with this developer was a fantastic experience. They delivered the project on time with exceptional attention to detail. The website looks stunning and performs flawlessly on all devices.',
  },
  {
    name: 'Uttam bhujel',      // TODO: Replace
    role: 'Startup Founder',     // TODO: Replace
    avatar: 'AC',
    text: 'Incredibly talented and professional. They understood our vision immediately and translated it into a beautiful, functional product. Highly recommend for any web development needs.',
  },
  {
    name: 'Shisher Bhandari',      // TODO: Replace
    role: 'Senior Developer',    // TODO: Replace
    avatar: 'CN',
    text: 'A great developer to collaborate with — clean code, strong communication, and always delivers. They brought creative ideas to the table that significantly improved our project.',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const go = (dir) => {
    setDirection(dir)
    setCurrent(c => (c + dir + testimonials.length) % testimonials.length)
  }

  const variants = {
    enter: (d) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
    exit: (d) => ({ opacity: 0, x: d > 0 ? -60 : 60, transition: { duration: 0.3 } }),
  }

  return (
    <section id="testimonials" ref={ref} className="section-pad relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-3xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-accent-cyan text-xs font-mono uppercase tracking-widest mb-3 text-center"
        >
          — Kind Words
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display font-bold text-3xl md:text-5xl text-center mb-14"
        >
          <span className="gradient-text">Testimonials</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative glass-card rounded-2xl border border-border p-8 md:p-10 overflow-hidden"
        >
          {/* Decorative quote icon */}
          {/* <Quote size={64} className="absolute top-6 right-6 text-accent-cyan/8" /> */}

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <p className="text-text-secondary text-base md:text-lg leading-relaxed mb-8 italic">
                &ldquo;{testimonials[current].text}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-cyan/30 to-accent-blue/30 border border-accent-cyan/25 flex items-center justify-center font-display font-bold text-sm text-accent-cyan">
                  {testimonials[current].avatar}
                </div>
                <div>
                  <p className="font-semibold text-text-primary text-sm">{testimonials[current].name}</p>
                  <p className="text-text-muted text-xs">{testimonials[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'w-6 bg-accent-cyan' : 'bg-text-muted/40 hover:bg-text-muted'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            {/* Arrows */}
            <div className="flex gap-2">
              <button
                onClick={() => go(-1)}
                className="w-9 h-9 rounded-xl glass-card border border-border hover:border-accent-cyan/30 flex items-center justify-center text-text-muted hover:text-text-primary transition-all"
                aria-label="Previous"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => go(1)}
                className="w-9 h-9 rounded-xl glass-card border border-border hover:border-accent-cyan/30 flex items-center justify-center text-text-muted hover:text-text-primary transition-all"
                aria-label="Next"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
