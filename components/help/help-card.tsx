import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

type HelpCardProps = { href: string; title: ReactNode; text: ReactNode }

/** One link on a help page: the whole card can be pressed. */
const HelpCard = ({ href, title, text }: HelpCardProps) => (
  <Link
    href={href}
    className="group flex h-full items-start justify-between gap-3 rounded-lg border border-green-200 bg-card p-4 transition-colors hover:border-green-500 hover:bg-green-50 dark:border-green-800 dark:hover:border-green-600 dark:hover:bg-green-900/40"
  >
    <span className="min-w-0">
      <span className="block font-semibold text-green-900 dark:text-green-100">{title}</span>
      <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{text}</span>
    </span>
    <ArrowRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-green-700 dark:text-green-400" />
  </Link>
)

export default HelpCard
