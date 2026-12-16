"use client"

import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Mail, MapPin, Github, Linkedin, Download } from "lucide-react"

import { GITHUB_URL, LINKEDIN_URL } from "@/lib/site"
import { HeroBackground } from "./hero-background"
import { Typewriter } from "./typewriter"

const roles = ["Applied Generative AI", "RAG & AI Agents", "LLM Systems in Production", "Full-Stack AI Apps", "Digital Health AI"]

const NAME = "Wiam Rabie"

const iconButton =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/60 bg-card/50 text-muted-foreground backdrop-blur-sm transition-colors hover:border-primary/40 hover:text-foreground"

export function Hero() {
  const reduceMotion = useReducedMotion()
  const fade = (delay: number, y = 24) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: "easeOut" as const },
        }

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pt-20">
      <HeroBackground />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.p {...fade(0, 0)}>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-primary backdrop-blur-sm">
            <MapPin size={12} aria-hidden="true" />
            AI Engineer · Fès, Morocco
          </span>
        </motion.p>

        {/* The visible name is split into letters for the animation; assistive tech reads the aria-label instead. */}
        <h1
          aria-label={`Hi, I'm ${NAME}`}
          className="mb-3 mt-8 text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-7xl"
        >
          <span aria-hidden="true">
            {"Hi, I'm "}
            <span className="inline-block whitespace-nowrap">
              {NAME.split("").map((char, i) => (
                <motion.span
                  key={`name-${i}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.04, ease: [0.215, 0.61, 0.355, 1] }}
                  className="inline-block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
                >
                  {char === " " ? " " : char}
                </motion.span>
              ))}
            </span>
          </span>
        </h1>

        <motion.p {...fade(0.8, 16)} className="mb-8 h-8 text-lg font-medium text-secondary sm:text-xl">
          <Typewriter words={roles} />
        </motion.p>

        <motion.p
          {...fade(1)}
          className="mx-auto mb-10 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          I build production-ready AI systems — RAG pipelines, voice and text AI agents, and the full-stack apps around
          them. Engineering degree in Digital Engineering & AI for Health, with a clinical background that keeps my
          solutions grounded in real users.
        </motion.p>

        <motion.div {...fade(1.2)} className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/25"
          >
            View Projects
            <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </a>

          <a
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/50 px-8 py-3.5 text-sm font-medium text-foreground backdrop-blur-sm transition-colors duration-300 hover:border-primary/40 hover:bg-card"
          >
            <Download size={16} aria-hidden="true" className="text-muted-foreground group-hover:text-primary" />
            Download CV
          </a>

          <div className="flex items-center gap-2">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className={iconButton}>
              <Github size={18} aria-hidden="true" />
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className={iconButton}>
              <Linkedin size={18} aria-hidden="true" />
            </a>
            <a href="#contact" aria-label="Contact section" className={iconButton}>
              <Mail size={18} aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        <motion.a
          href="#about"
          aria-label="Scroll to About"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="mx-auto mt-16 flex h-10 w-6 justify-center rounded-full border-2 border-muted-foreground/30 p-1"
        >
          <motion.span
            animate={reduceMotion ? undefined : { y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="block h-2.5 w-1.5 rounded-full bg-primary/70"
          />
        </motion.a>
      </div>
    </section>
  )
}
