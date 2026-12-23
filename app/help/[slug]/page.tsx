import { notFound } from "next/navigation"
import { pageMetadata } from "@/lib/seo"
import { HELP_SLUGS, HELP_TOPICS, QUESTIONS_SLUG, helpPath } from "@/lib/help-topics"
import HelpQuestions from "@/components/help/help-questions"
import HelpTopicPage from "@/components/help/help-topic-page"
import en from "@/locales/en/pages/help.json"

type HelpSlugProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export const generateStaticParams = () => HELP_SLUGS.map((slug) => ({ slug }))

export async function generateMetadata({ params }: HelpSlugProps) {
  const { slug } = await params
  const text = en.topics[slug as keyof typeof en.topics]
  return pageMetadata({ title: `Help: ${text.title}`, description: text.summary, path: helpPath(slug) })
}

const HelpSlugPage = async ({ params }: HelpSlugProps) => {
  const { slug } = await params
  if (slug === QUESTIONS_SLUG) return <HelpQuestions />
  const topic = HELP_TOPICS.find((item) => item.slug === slug)
  if (!topic) notFound()
  return <HelpTopicPage topic={topic} />
}

export default HelpSlugPage
