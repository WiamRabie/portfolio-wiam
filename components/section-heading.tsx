import { ScrollReveal } from "./scroll-reveal"

interface SectionHeadingProps {
  label: string
  title: string
  description?: string
}

export function SectionHeading({ label, title, description }: SectionHeadingProps) {
  return (
    <ScrollReveal className="mb-12 text-center md:mb-16">
      <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">{label}</p>
      <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h2>
      {description && <p className="mx-auto max-w-2xl text-pretty text-muted-foreground">{description}</p>}
    </ScrollReveal>
  )
}
