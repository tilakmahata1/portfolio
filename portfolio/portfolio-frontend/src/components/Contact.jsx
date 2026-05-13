import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Send, CheckCircle2, XCircle, Github, Linkedin, Mail, Loader2 } from 'lucide-react'
import { submitContact } from '../api/api'

// TODO: Replace with your actual contact info
const CONTACT_EMAIL = 'mahatatluck@gmail.com'
const GITHUB_URL = 'https://github.com/tilakmahata1'
const LINKEDIN_URL = 'https://www.linkedin.com/in/tilak-mahata-395716252/'

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' }

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
}

function InputField({ label, id, type = 'text', value, onChange, error, placeholder, required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium text-text-secondary font-mono uppercase tracking-wide">
        {label} {required && <span className="text-accent-cyan">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={e => onChange(id, e.target.value)}
        placeholder={placeholder}
        className={`bg-surface/60 border rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/60 outline-none transition-all duration-200 focus:ring-1 ${
          error
            ? 'border-red-500/60 focus:border-red-400 focus:ring-red-400/20'
            : 'border-border hover:border-text-muted/30 focus:border-accent-cyan/60 focus:ring-accent-cyan/20'
        }`}
      />
      {error && <p className="text-red-400 text-xs">{error}</p>}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // 'sending' | 'success' | 'error'
  const [serverMsg, setServerMsg] = useState('')
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const setField = (key, val) => {
    setForm(f => ({ ...f, [key]: val }))
    setErrors(e => ({ ...e, [key]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.subject.trim()) e.subject = 'Subject is required'
    if (!form.message.trim()) e.message = 'Message is required'
    else if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setStatus('sending')
    try {
      const data = await submitContact(form)
      setServerMsg(data.message || "Message sent! I'll get back to you soon.")
      setStatus('success')
      setForm(INITIAL_FORM)
    } catch (err) {
      const apiErrors = err?.response?.data?.errors
      if (apiErrors) {
        const flat = {}
        Object.entries(apiErrors).forEach(([k, v]) => { flat[k] = Array.isArray(v) ? v[0] : v })
        setErrors(flat)
        setStatus(null)
      } else {
        setServerMsg("Something went wrong. Please try again or email me directly.")
        setStatus('error')
      }
    }
  }

  return (
    <section id="contact" ref={ref} className="section-pad relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.p
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0}
          className="text-accent-cyan text-xs font-mono uppercase tracking-widest mb-3 text-center"
        >
          — Get In Touch
        </motion.p>
        <motion.h2
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={1}
          className="font-display font-bold text-3xl md:text-5xl text-center mb-14"
        >
          Let&apos;s <span className="gradient-text">Work Together</span>
        </motion.h2>

        <div className="grid md:grid-cols-5 gap-10 items-start">
          {/* Left: contact info */}
          <motion.div
            variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={2}
            className="md:col-span-2 flex flex-col gap-6"
          >
            <div className="glass-card rounded-2xl border border-border p-6">
              <h3 className="font-display font-semibold text-lg text-text-primary mb-2">
                Open to opportunities
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {/* TODO: Personalize this message */}
                Whether you&apos;re looking for a freelance developer, have a project idea, or want to hire for your team — I&apos;d love to hear from you.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-3 p-4 glass-card rounded-xl border border-border hover:border-accent-cyan/30 transition-all duration-200 group"
              >
                <Mail size={18} className="text-accent-cyan flex-shrink-0" />
                <div>
                  <p className="text-xs text-text-muted">Email</p>
                  <p className="text-sm text-text-primary group-hover:text-accent-cyan transition-colors">{CONTACT_EMAIL}</p>
                </div>
              </a>
              <a
                href={GITHUB_URL} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 glass-card rounded-xl border border-border hover:border-accent-cyan/30 transition-all duration-200 group"
              >
                <Github size={18} className="text-text-secondary flex-shrink-0" />
                <div>
                  <p className="text-xs text-text-muted">GitHub</p>
                  <p className="text-sm text-text-primary group-hover:text-accent-cyan transition-colors">github.com/tilakmahata1</p>
                </div>
              </a>
              <a
                href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 glass-card rounded-xl border border-border hover:border-accent-cyan/30 transition-all duration-200 group"
              >
                <Linkedin size={18} className="text-accent-blue flex-shrink-0" />
                <div>
                  <p className="text-xs text-text-muted">LinkedIn</p>
                  <p className="text-sm text-text-primary group-hover:text-accent-cyan transition-colors">linkedin.com/in/tilak-mahata-395716252</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={3}
            className="md:col-span-3"
          >
            <form onSubmit={handleSubmit} noValidate className="glass-card rounded-2xl border border-border p-6 md:p-8 flex flex-col gap-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <InputField label="Full Name" id="name" value={form.name} onChange={setField} error={errors.name} placeholder="John Doe" required />
                <InputField label="Email Address" id="email" type="email" value={form.email} onChange={setField} error={errors.email} placeholder="john@example.com" required />
              </div>
              <InputField label="Subject" id="subject" value={form.subject} onChange={setField} error={errors.subject} placeholder="Project Inquiry" required />
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-medium text-text-secondary font-mono uppercase tracking-wide">
                  Message <span className="text-accent-cyan">*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={e => setField('message', e.target.value)}
                  placeholder="Tell me about your project..."
                  className={`bg-surface/60 border rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/60 outline-none resize-none transition-all duration-200 focus:ring-1 ${
                    errors.message
                      ? 'border-red-500/60 focus:border-red-400 focus:ring-red-400/20'
                      : 'border-border hover:border-text-muted/30 focus:border-accent-cyan/60 focus:ring-accent-cyan/20'
                  }`}
                />
                {errors.message && <p className="text-red-400 text-xs">{errors.message}</p>}
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={status === 'sending' || status === 'success'}
                className="group flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-blue text-bg font-semibold text-sm disabled:opacity-60 hover:shadow-glow-cyan hover:scale-[1.02] active:scale-95 transition-all duration-300"
              >
                {status === 'sending' ? (
                  <><Loader2 size={16} className="animate-spin" /> Sending…</>
                ) : status === 'success' ? (
                  <><CheckCircle2 size={16} /> Sent!</>
                ) : (
                  <><Send size={16} className="group-hover:translate-x-0.5 transition-transform" /> Send Message</>
                )}
              </button>

              {/* Status feedback */}
              <AnimatePresence>
                {(status === 'success' || status === 'error') && serverMsg && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`flex items-start gap-2.5 rounded-xl px-4 py-3 text-sm ${
                      status === 'success'
                        ? 'bg-emerald-500/10 border border-emerald-500/25 text-emerald-400'
                        : 'bg-red-500/10 border border-red-500/25 text-red-400'
                    }`}
                  >
                    {status === 'success' ? <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5" /> : <XCircle size={16} className="flex-shrink-0 mt-0.5" />}
                    {serverMsg}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
