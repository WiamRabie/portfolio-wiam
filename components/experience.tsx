import { Briefcase, GraduationCap, type LucideIcon } from "lucide-react"

import { SectionHeading } from "./section-heading"
import { ScrollReveal } from "./scroll-reveal"

type Item = {
  period: string
  title: string
  org: string
  context?: string
  points: string[]
}

const work: Item[] = [
  {
    period: "Mar 2026 – Jul 2026",
    title: "AI Engineer Intern (final-year project)",
    org: "Wineo AI · Casablanca",
    context: "Wineo CX — multi-tenant omnichannel customer-experience platform",
    points: [
      "Voice and text AI agents (Gemini Live) with RAG on PostgreSQL/pgvector, appointment booking and human handoff.",
      "Omnichannel inbox: voice, WhatsApp, SMS and email (Twilio, Meta Cloud API) with a light CRM.",
      "Multi-tenant FastAPI backend and React/TypeScript frontend; benchmark of voice-agent stacks (LiveKit, Pipecat, Twilio).",
    ],
  },
  {
    period: "Jun 2025 – Aug 2025",
    title: "AI / RAG Engineer Intern",
    org: "SITA · Casablanca",
    context: "SkyBot — internal document assistant",
    points: [
      "End-to-end RAG pipeline (FAISS, LLaMA) exposed through a FastAPI API and a web interface.",
      "Adopted by business teams and published as open source.",
    ],
  },
  {
    period: "Jul 2024",
    title: "Web Development Intern",
    org: "GD Scan · Casablanca",
    points: ["Responsive corporate website and employee management portal (HTML, CSS, JavaScript)."],
  },
]

const education: Item[] = [
  {
    period: "2023 – 2026",
    title: "Engineering Degree — Digital Engineering & AI in Health",
    org: "SUPTECH Santé · Mohammedia",
    points: ["State-recognized engineering degree focused on AI, machine learning, deep learning and production software."],
  },
  {
    period: "2020 – 2023",
    title: "Physiotherapy Studies",
    org: "3-year program with clinical internships",
    points: ["Clinical reasoning, rehabilitation workflows and patient-centered communication."],
  },
  {
    period: "2019",
    title: "Baccalaureate — Mathematical Sciences B",
    org: "Groupe Scolaire Magellan · Fès",
    points: ["French option."],
  },
]

function Timeline({ heading, icon: Icon, items }: { heading: string; icon: LucideIcon; items: Item[] }) {
  return (
    <div>
      <h3 className="mb-8 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-foreground">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon size={16} aria-hidden="true" />
        </span>
        {heading}
      </h3>
      <ol className="relative space-y-8 border-l border-border/70 pl-6">
        {items.map((item, i) => (
          <li key={item.title} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-background"
            />
            <ScrollReveal delay={i * 0.08}>
              <p className="mb-1 text-xs font-medium uppercase tracking-wider text-primary">{item.period}</p>
              <h4 className="text-base font-semibold text-foreground">{item.title}</h4>
              <p className="mb-2 text-sm text-secondary">{item.org}</p>
              {item.context && <p className="mb-2 text-sm italic text-muted-foreground/90">{item.context}</p>}
              <ul className="space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                {item.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary/70" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Experience() {
  return (
    <section id="experience" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Experience"
          title="Experience & Education"
          description="Hands-on AI engineering in companies, built on a scientific and clinical foundation."
        />
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          <Timeline heading="Experience" icon={Briefcase} items={work} />
          <Timeline heading="Education" icon={GraduationCap} items={education} />
        </div>
      </div>
    </section>
  )
}
