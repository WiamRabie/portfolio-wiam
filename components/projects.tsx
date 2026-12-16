"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "./section-heading"
import { ScrollReveal } from "./scroll-reveal"
import {
  type LucideIcon,
  Github,
  Link as LinkIcon,
  Bot,
  Wind,
  FlaskConical,
  MessageCircle,
  ShieldAlert,
  Stethoscope,
  Building2,
  PlaneTakeoff,
  BarChart3,
  Activity,
} from "lucide-react"

type Project = {
  title: string
  description: string
  tags: string[]
  icon: LucideIcon
  accent: "primary" | "secondary" | "accent"
  links?: { label: string; href: string; icon: LucideIcon }[]
}

const projects: Project[] = [
  {
    title: "SkyBot — RAG AI Assistant",
    description:
      "AI assistant built with Retrieval-Augmented Generation (RAG): users upload documents and ask questions. Combines semantic search with LLMs via a clean API and web interface.",
    tags: ["Python", "FastAPI", "LangChain", "FAISS", "Groq LLMs", "REST API"],
    icon: Bot,
    accent: "primary",
    links: [
      { label: "GitHub", href: "https://github.com/WiamRabie/skybot", icon: Github },
    ],
  },
  {
    title: "WhatsApp Intelligent Agent (MVP)",
    description:
      "Intelligent WhatsApp agent MVP designed to automate customer orders, validate requests, and interact with backend systems using LLMs and structured data.",
    tags: ["FastAPI", "SQL", "LLMs", "RAG", "Automation"],
    icon: MessageCircle,
    accent: "primary",
  },
  {
    title: "Soukar-E — Glucose Tracking App",
    description:
      "Full-stack blood glucose tracking app: JWT authentication, client-side OCR to read glucometer values from a photo (no image sent to the server), OpenAI-based glycemic risk analysis with an offline rule-engine fallback, dashboards, and PDF export.",
    tags: ["Next.js", "TypeScript", "Flask", "PostgreSQL", "OpenAI API", "Docker"],
    icon: Activity,
    accent: "accent",
  },
  {
    title: "Medical Imaging — Deep Learning",
    description:
      "CNN-based models for Alzheimer’s disease detection on brain MRI and knee osteoarthritis grading on X-rays.",
    tags: ["CNN", "Deep Learning", "Medical Imaging", "Python"],
    icon: Stethoscope,
    accent: "accent",
  },
  {
    title: "Air Quality Analysis — Beijing PM2.5",
    description:
      "Deep learning and data science workflow on the Beijing PM2.5 dataset with preprocessing, modeling, and evaluation in a structured notebook pipeline.",
    tags: ["Python", "Pandas", "scikit-learn", "Deep Learning", "Jupyter"],
    icon: Wind,
    accent: "secondary",
    links: [
      { label: "GitHub", href: "https://github.com/WiamRabie/air-quality-analysis", icon: Github },
    ],
  },
  {
    title: "Iris Species Classification — ML Pipeline",
    description:
      "End-to-end supervised machine learning pipeline: EDA, preprocessing, model training, hyperparameter tuning, and evaluation with clear visualizations.",
    tags: ["Python", "scikit-learn", "Pandas", "NumPy", "Matplotlib"],
    icon: FlaskConical,
    accent: "accent",
    links: [
      { label: "GitHub", href: "https://github.com/WiamRabie/iris-ml-classification-pipeline", icon: Github },
      {
        label: "Colab",
        href: "https://colab.research.google.com/github/WiamRabie/iris-ml-classification-pipeline/blob/main/notebooks/01_iris_classification_pipeline.ipynb",
        icon: LinkIcon,
      },
    ],
  },
  {
    title: "Bank Fraud Detection",
    description:
      "Fraud and anomaly detection system for banking transactions using feature engineering and machine learning techniques.",
    tags: ["Python", "Pandas", "scikit-learn", "Anomaly Detection"],
    icon: ShieldAlert,
    accent: "secondary",
  },
  {
    title: "Flight Delay Prediction",
    description:
      "Exploratory analysis, feature engineering, and supervised modeling to predict flight delays, with comparison and interpretation of model performance.",
    tags: ["Python", "scikit-learn", "Pandas", "Feature Engineering"],
    icon: PlaneTakeoff,
    accent: "primary",
  },
  {
    title: "BI & Decision Analytics Pipeline",
    description:
      "ETL pipeline design with analytical KPIs and Power BI dashboards to support data-driven decision making.",
    tags: ["ETL", "SQL", "Power BI", "Data Pipelines"],
    icon: BarChart3,
    accent: "secondary",
  },
  {
    title: "Corporate Website — GD Scan",
    description:
      "Responsive corporate website and employee portal built during my internship at GD Scan.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive UI"],
    icon: Building2,
    accent: "primary",
  }
]

const accentStyles = {
  primary: {
    bg: "bg-primary/10",
    text: "text-primary",
    tag: "bg-primary/10 text-primary",
    glow: "from-primary/20 via-primary/10",
  },
  secondary: {
    bg: "bg-secondary/10",
    text: "text-secondary",
    tag: "bg-secondary/10 text-secondary",
    glow: "from-secondary/20 via-secondary/10",
  },
  accent: {
    bg: "bg-accent/15",
    text: "text-accent",
    tag: "bg-accent/15 text-accent",
    glow: "from-accent/30 via-accent/10",
  },
}

export function Projects() {
  return (
    <section id="projects" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Projects"
          title="Featured Work"
          description="Selected projects in generative AI, machine learning, digital health and web development."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => {
            const style = accentStyles[project.accent]
            return (
              <ScrollReveal key={project.title} delay={(i % 3) * 0.08}>
                <motion.article
                  className="group relative flex h-full flex-col rounded-2xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm transition-colors hover:border-primary/30"
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div
                    aria-hidden="true"
                    className={`mb-5 flex h-28 items-center justify-center rounded-xl bg-gradient-to-br ${style.glow} to-transparent`}
                  >
                    <project.icon size={36} className={style.text} />
                  </div>

                  <h3 className="mb-2 text-base font-semibold text-foreground">{project.title}</h3>
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

                  <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
                    {project.tags.map((tag) => (
                      <li key={tag} className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${style.tag}`}>
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {project.links?.length ? (
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-border/50 pt-4">
                      {project.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${l.label} — ${project.title}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border/60 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                        >
                          <l.icon size={14} aria-hidden="true" />
                          {l.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </motion.article>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
