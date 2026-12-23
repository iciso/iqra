"use client"

import Link from "next/link"
import { useTranslation } from "react-i18next"
import SectionHeading from "@/components/shared/section-heading"
import HelpShell from "@/components/help/help-shell"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { QUESTIONS_SLUG } from "@/lib/help-topics"

type QuestionGroup = { title: string; items: Record<string, { q: string; a: string }> }

const HelpQuestions = () => {
  const { t } = useTranslation("help")
  const groups = t("questions", { returnObjects: true }) as unknown as Record<string, QuestionGroup>

  return (
    <HelpShell slug={QUESTIONS_SLUG}>
      {Object.entries(groups).map(([id, group]) => (
        <section key={id} aria-labelledby={`questions-${id}`}>
          <SectionHeading id={`questions-${id}`} align="left" className="mb-2" title={group.title} />
          <Accordion type="multiple">
            {Object.entries(group.items).map(([key, item]) => (
              <AccordionItem key={key} value={key}>
                <AccordionTrigger className="gap-3 text-left leading-relaxed">{item.q}</AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      ))}

      <section aria-labelledby="help-stuck">
        <SectionHeading id="help-stuck" align="left" className="mb-4" title={t("ui.stuckTitle")} lede={t("ui.stuckText")} />
        <Button asChild variant="outline" size="sm">
          <Link href="/about">{t("ui.contact")}</Link>
        </Button>
      </section>
    </HelpShell>
  )
}

export default HelpQuestions
