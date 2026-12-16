import { HeartPulse, PlayCircle } from "lucide-react"

import { SectionHeading } from "./section-heading"
import { ScrollReveal } from "./scroll-reveal"

const card = "h-full rounded-2xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm"

export function HealthcareBackground() {
  return (
    <section id="healthcare" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Background"
          title="Healthcare & Rehabilitation"
          description="My clinical background helps me design AI solutions that are realistic, responsible and useful for patients and caregivers."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <ScrollReveal>
            <div className={card}>
              <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-foreground">
                <HeartPulse size={18} className="text-primary" aria-hidden="true" />
                Why it matters for AI in health
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                Three years of physiotherapy studies, with clinical internships in rehabilitation, gave me first-hand knowledge
                of patients, clinicians and their workflows.
              </p>
              <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                {[
                  "I understand real-world clinical constraints before writing a line of code.",
                  "I can talk with doctors, therapists and non-technical stakeholders in their own terms.",
                  "I design AI systems that are practical, ethical and centered on the patient.",
                ].map((t) => (
                  <li key={t} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary/70" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <figure className={card}>
              <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-foreground">
                <PlayCircle size={18} className="text-primary" aria-hidden="true" />
                Physiotherapy thesis defense (excerpt)
              </h3>
              <video
                src="/kine-preview.mp4"
                controls
                preload="metadata"
                playsInline
                className="aspect-video w-full rounded-lg bg-black object-contain"
                aria-label="Excerpt of Wiam Rabie's physiotherapy thesis defense"
              />
              <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
                A short excerpt showing how I structure and present complex topics to an audience.
              </figcaption>
            </figure>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
