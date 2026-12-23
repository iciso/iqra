"use client"

import Link from "next/link"
import { HelpCircle } from "lucide-react"
import { useTranslation } from "react-i18next"
import { helpPath } from "@/lib/help-topics"
import { cn } from "@/lib/utils"

type HelpLinkProps = {
  slug: string
  /** Opens beside the page, for places where leaving would lose what the player is doing. */
  newTab?: boolean
  className?: string
}

/** Small link from a screen to the help page about it. */
const HelpLink = ({ slug, newTab = false, className }: HelpLinkProps) => {
  const { t } = useTranslation("help")
  return (
    <Link
      href={helpPath(slug)}
      {...(newTab ? { target: "_blank", rel: "noopener" } : {})}
      className={cn(
        "inline-flex items-center gap-1.5 text-sm text-green-700 underline-offset-4 hover:underline dark:text-green-400",
        className,
      )}
    >
      <HelpCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
      <span>
        {t("ui.help")}: {t(`topics.${slug}.title`)}
        {newTab && <span className="sr-only"> ({t("ui.newTab")})</span>}
      </span>
    </Link>
  )
}

export default HelpLink
