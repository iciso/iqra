"use client"

import Link from "next/link"
import { Info } from "lucide-react"
import { useTranslation } from "react-i18next"
import SectionHeading from "@/components/shared/section-heading"
import HelpCardGrid from "@/components/help/help-card-grid"
import HelpShell from "@/components/help/help-shell"
import { Button } from "@/components/ui/button"
import { QUESTIONS_SLUG, helpPath, type HelpTopic } from "@/lib/help-topics"

const HelpTopicPage = ({ topic }: { topic: HelpTopic }) => {
  const { t } = useTranslation("help")
  const lines = (part: "steps" | "notes") =>
    Object.entries(t(`topics.${topic.slug}.${part}`, { returnObjects: true }) as Record<string, string>)

  return (
    <HelpShell slug={topic.slug}>
      <section aria-labelledby="help-steps">
        <SectionHeading id="help-steps" align="left" className="mb-4" title={t("ui.steps")} />
        <ol className="space-y-4">
          {lines("steps").map(([key, text], index) => (
            <li key={key} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-semibold text-green-900 dark:bg-green-900/60 dark:text-green-100"
              >
                {index + 1}
              </span>
              <span className="min-w-0 leading-7">{text}</span>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">{t("ui.open")}:</span>
          {topic.links.map((link) => (
            <Button key={link.href} asChild size="sm" className="bg-green-700 text-white hover:bg-green-800">
              <Link href={link.href}>{t(link.labelKey)}</Link>
            </Button>
          ))}
        </div>
      </section>

      <section aria-labelledby="help-notes">
        <SectionHeading id="help-notes" align="left" className="mb-4" title={t("ui.notes")} />
        <ul className="space-y-3">
          {lines("notes").map(([key, text]) => (
            <li key={key} className="flex items-start gap-3">
              <Info aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-green-700 dark:text-green-400" />
              <span className="min-w-0 leading-relaxed">{text}</span>
            </li>
          ))}
        </ul>
      </section>

      <HelpCardGrid
        id="help-related"
        title={t("ui.related")}
        cards={[...topic.related, QUESTIONS_SLUG].map((slug) => ({
          href: helpPath(slug),
          title: t(`topics.${slug}.title`),
          text: t(`topics.${slug}.summary`),
        }))}
      />
    </HelpShell>
  )
}

export default HelpTopicPage
