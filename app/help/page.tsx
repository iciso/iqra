import { pageMetadata } from "@/lib/seo"
import HelpStart from "@/components/help/help-start"

export const metadata = pageMetadata({
  title: "Help",
  description: "Short help pages for IQRA: take a quiz, save your score, send a challenge and see who won.",
  path: "/help",
})

const HelpPage = () => <HelpStart />

export default HelpPage
