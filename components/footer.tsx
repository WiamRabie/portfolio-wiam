import { GITHUB_URL, LINKEDIN_URL, EMAIL } from "@/lib/site"

export function Footer() {
  return (
    <footer className="border-t border-border/50 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} Wiam Rabie</p>
        <ul className="flex items-center gap-5">
          <li>
            <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-primary">
              Email
            </a>
          </li>
          <li>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
