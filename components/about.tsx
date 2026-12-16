"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Languages, Palette, Brush, Gamepad2, Dumbbell, Music, type LucideIcon } from "lucide-react"

import { SectionHeading } from "./section-heading"
import { ScrollReveal } from "./scroll-reveal"
import { AnimatedCounter } from "./animated-counter"

const languages = [
  { name: "Arabic", level: "Native", pct: 100 },
  { name: "French", level: "Fluent (B2)", pct: 80 },
  { name: "English", level: "Professional (TOEIC)", pct: 75 },
  { name: "German", level: "Beginner (A1)", pct: 20 },
]

const interests: { name: string; icon: LucideIcon }[] = [
  { name: "Sculpture", icon: Palette },
  { name: "Painting", icon: Brush },
  { name: "Languages", icon: Languages },
  { name: "Gaming", icon: Gamepad2 },
  { name: "Fitness", icon: Dumbbell },
  { name: "Dance", icon: Music },
]

const stats = [
  { target: 10, suffix: "", label: "Projects" },
  { target: 3, suffix: "", label: "Internships" },
  { target: 4, suffix: "", label: "Languages" },
  { target: 100, suffix: "%", label: "IBM RAG cert. score" },
]

const card = "rounded-2xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm"

export function About() {
  return (
    <section id="about" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="About Me"
          title="Engineer first, with a healthcare mindset"
          description="I turn AI research ideas into tools people actually use — and I care about how they feel to use."
        />

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Story */}
          <ScrollReveal className="lg:col-span-3">
            <div className={`${card} flex h-full flex-col gap-6 sm:flex-row sm:items-start`}>
              <div className="relative mx-auto shrink-0 sm:mx-0">
                <div
                  aria-hidden="true"
                  className="absolute -inset-1.5 rounded-2xl bg-gradient-to-br from-primary/50 via-secondary/40 to-accent/40 blur-[2px]"
                />
                <Image
                  src="/images/wiame-profile.jpeg"
                  alt="Portrait of Wiam Rabie"
                  width={176}
                  height={176}
                  sizes="176px"
                  className="relative h-44 w-44 rounded-2xl object-cover"
                />
              </div>

              <div className="space-y-4 leading-relaxed text-muted-foreground">
                <p>
                  I&apos;m an engineer in <span className="text-foreground">Digital Engineering &amp; Artificial Intelligence</span>,
                  with solid foundations in machine learning and deep learning and a specialization in{" "}
                  <span className="text-foreground">applied generative AI</span>: RAG pipelines, AI agents and LLM systems in
                  production.
                </p>
                <p>
                  For my final-year project at <span className="text-foreground">Wineo AI</span>, I worked end-to-end on Wineo CX, a
                  multi-tenant customer-experience platform: AI voice and text agents, backend integrations and frontend. Before
                  that, I built <span className="text-foreground">SkyBot</span>, an internal RAG assistant adopted by business teams
                  at SITA.
                </p>
                <p>
                  Three years of physiotherapy studies taught me to listen to users and understand real clinical workflows — a
                  perspective I bring to every AI product I design.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Stats */}
          <ScrollReveal className="lg:col-span-2" delay={0.1}>
            <div className={`${card} grid h-full grid-cols-2 place-content-center gap-x-6 gap-y-8`}>
              {stats.map((s) => (
                <AnimatedCounter key={s.label} target={s.target} suffix={s.suffix} label={s.label} />
              ))}
            </div>
          </ScrollReveal>

          {/* Languages */}
          <ScrollReveal className="lg:col-span-3" delay={0.1}>
            <div className={`${card} h-full`}>
              <h3 className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-foreground">
                <Languages size={18} className="text-primary" aria-hidden="true" />
                Languages
              </h3>
              <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {languages.map((lang) => (
                  <li key={lang.name}>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="text-sm text-foreground">{lang.name}</span>
                      <span className="text-xs font-medium text-primary">{lang.level}</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted" aria-hidden="true">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Interests */}
          <ScrollReveal className="lg:col-span-2" delay={0.2}>
            <div className={`${card} h-full`}>
              <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-foreground">Interests</h3>
              <ul className="grid grid-cols-2 gap-3">
                {interests.map((interest) => (
                  <li
                    key={interest.name}
                    className="flex items-center gap-2.5 rounded-lg bg-muted/50 px-3 py-2.5 transition-colors duration-200 hover:bg-muted"
                  >
                    <interest.icon size={16} className="shrink-0 text-accent" aria-hidden="true" />
                    <span className="text-sm text-foreground">{interest.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
