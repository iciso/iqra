import SectionHeading from "@/components/shared/section-heading"
import HelpCard from "@/components/help/help-card"

type HelpCardGridProps = {
  id: string
  title: string
  lede?: string
  cards: { href: string; title: string; text: string }[]
}

const HelpCardGrid = ({ id, title, lede, cards }: HelpCardGridProps) => (
  <section aria-labelledby={id}>
    <SectionHeading id={id} align="left" className="mb-4" title={title} lede={lede} />
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <li key={card.href}>
          <HelpCard {...card} />
        </li>
      ))}
    </ul>
  </section>
)

export default HelpCardGrid
