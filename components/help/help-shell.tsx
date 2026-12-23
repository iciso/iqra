"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useTranslation } from "react-i18next"
import PageHeader from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { pageContainerClass } from "@/lib/page-layout"

/** Title, short text and the way back: the same on every help page. */
const HelpShell = ({ slug, children }: { slug: string; children: ReactNode }) => {
  const { t } = useTranslation("help")
  return (
    <div className={pageContainerClass}>
      <PageHeader
        title={t(`topics.${slug}.title`)}
        subtitle={t(`topics.${slug}.summary`)}
        actions={
          <Button asChild variant="outline" size="sm">
            <Link href="/help">
              <ArrowLeft aria-hidden="true" className="mr-1.5 h-4 w-4" />
              {t("ui.allHelp")}
            </Link>
          </Button>
        }
      />
      <div className="max-w-3xl space-y-10">{children}</div>
    </div>
  )
}

export default HelpShell
