"use client"

import { useTranslation } from "react-i18next"
import PageHeader from "@/components/shared/page-header"
import HelpCard from "@/components/help/help-card"
import HelpCardGrid from "@/components/help/help-card-grid"
import { HELP_GROUPS, HELP_TOPICS, MORE_HELP, QUESTIONS_SLUG, helpPath } from "@/lib/help-topics"
import { pageContainerClass } from "@/lib/page-layout"

const HelpStart = () => {
  const { t } = useTranslation("help")
  const card = (slug: string) => ({
    href: helpPath(slug),
    title: t(`topics.${slug}.title`),
    text: t(`topics.${slug}.summary`),
  })

  return (
    <div className={pageContainerClass}>
      <PageHeader title={t("ui.title")} subtitle={t("ui.subtitle")} />
      <div className="space-y-10">
        <HelpCard {...card(QUESTIONS_SLUG)} />
        {HELP_GROUPS.map((group) => (
          <HelpCardGrid
            key={group}
            id={`help-${group}`}
            title={t(`groups.${group}.title`)}
            lede={t(`groups.${group}.text`)}
            cards={HELP_TOPICS.filter((topic) => topic.group === group).map((topic) => card(topic.slug))}
          />
        ))}
        <HelpCardGrid
          id="help-more"
          title={t("groups.more.title")}
          lede={t("groups.more.text")}
          cards={MORE_HELP.map((item) => ({ href: item.href, title: t(item.labelKey), text: t(item.textKey) }))}
        />
      </div>
    </div>
  )
}

export default HelpStart
