import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  GraduationCap,
  Code2,
  Palette,
  Download,
} from "lucide-react";

import profile from "../assets/profile.jpeg"; // Change extension if needed

const RESUME_URL = "/resume.pdf";

const highlights = [
  {
    icon: GraduationCap,
    label: "BCA Graduate",
    sub: "Bachelor in Computer Applications",
  },
  {
    icon: Code2,
    label: "Full Stack Dev",
    sub: "React · Django · REST APIs",
  },
  {
    icon: Palette,
    label: "Web Designer",
    sub: "UI/UX · Tailwind · Figma",
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },

  visible: (i = 0) => ({
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.6,
      delay: i * 0.12,
      ease: "easeOut",
    },
  }),
};

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  return (
    <section
      id="about"
      ref={ref}
      className="section-pad relative"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Label */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={0}
          className="text-accent-cyan text-xs font-mono uppercase tracking-widest mb-3 text-center"
        >
          — Who I Am
        </motion.p>

        {/* Heading */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={1}
          className="font-display font-bold text-3xl md:text-5xl text-center mb-14"
        >
          About <span className="gradient-text">Me</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={2}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent-cyan via-accent-blue to-accent-violet blur-lg opacity-30 scale-105" />

              {/* Image Container */}
              <div className="relative w-64 h-72 md:w-80 md:h-96 rounded-2xl overflow-hidden border border-border glass-card">
                <img
                  src={profile}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Badge */}
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-4 -right-4 glass-card border border-accent-cyan/25 rounded-xl px-4 py-2 text-xs font-mono"
              >
                <span className="text-accent-cyan">
                  2+
                </span>

                <span className="text-text-secondary ml-1">
                  yrs experience
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Content */}
          <div className="flex flex-col gap-6">
            {/* Bio Card */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={3}
              className="glass-card rounded-2xl p-6 border border-border"
            >
              <h3 className="font-display font-semibold text-lg text-text-primary mb-3">
                Hi, I&apos;m{" "}
                <span className="gradient-text">
                  Tilak Mahata
                </span>{" "}
                👋
              </h3>

              <p className="text-text-secondary text-sm leading-relaxed mb-3">
                A passionate Full Stack Web Developer
                and Designer based in Nepal, holding a
                <strong className="text-text-primary">
                  {" "}
                  Bachelor of Computer Applications
                  (BCA)
                </strong>{" "}
                degree.
              </p>

              <p className="text-text-secondary text-sm leading-relaxed">
                I specialize in building modern,
                responsive, and scalable web
                applications using React, Django,
                Tailwind CSS, REST APIs, and modern
                frontend technologies.
              </p>
            </motion.div>

            {/* Highlight Cards */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={4}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3"
            >
              {highlights.map(
                ({ icon: Icon, label, sub }) => (
                  <div
                    key={label}
                    className="border-glow glass-card rounded-xl p-4 border border-border hover:border-accent-cyan/30 transition-colors duration-300 group"
                  >
                    <Icon
                      size={20}
                      className="text-accent-cyan mb-2"
                    />

                    <p className="text-text-primary text-sm font-semibold">
                      {label}
                    </p>

                    <p className="text-text-muted text-xs mt-0.5">
                      {sub}
                    </p>
                  </div>
                )
              )}
            </motion.div>

            {/* Resume Button */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={5}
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
  );
}