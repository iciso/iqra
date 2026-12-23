// Every help page, as plain data. The words are in locales/<lng>/pages/help.json.
// `pnpm check:help` fails when a link here goes nowhere or a menu page has no help.

export type HelpGroup = "learn" | "rival"

export type HelpLinkItem = {
  href: string
  /** Full key of the text the site already uses for that page, e.g. "common:nav.subjects". */
  labelKey: string
}

export type HelpTopic = {
  slug: string
  group: HelpGroup
  /** The screens this page explains. */
  screens: string[]
  /** Buttons at the end of the page. */
  links: HelpLinkItem[]
  /** Slugs of help pages to read next. */
  related: string[]
}

const SUBJECTS = { href: "/subjects", labelKey: "common:nav.subjects" }
const CHALLENGES = { href: "/challenges", labelKey: "common:nav.challenges" }
const LEADERBOARD = { href: "/leaderboard", labelKey: "common:nav.leaderboard" }
const PROFILE = { href: "/profile", labelKey: "common:nav.profile" }
const BADGES = { href: "/badges", labelKey: "profile:profile.tabBadges" }

export const QUESTIONS_SLUG = "questions"

export const HELP_GROUPS: HelpGroup[] = ["learn", "rival"]

export const HELP_TOPICS: HelpTopic[] = [
  { slug: "take-a-quiz", group: "learn", screens: ["/subjects", "/subjects/[slug]", "/quiz"], links: [SUBJECTS], related: ["save-your-score", "language-and-theme"] },
  { slug: "save-your-score", group: "learn", screens: ["/results"], links: [SUBJECTS, LEADERBOARD], related: ["leaderboard", "profile"] },
  { slug: "leaderboard", group: "learn", screens: ["/leaderboard"], links: [LEADERBOARD], related: ["save-your-score", "profile"] },
  { slug: "profile", group: "learn", screens: ["/profile"], links: [PROFILE], related: ["badges", "see-who-won"] },
  { slug: "badges", group: "learn", screens: ["/badges"], links: [BADGES], related: ["take-a-quiz", "profile"] },
  { slug: "language-and-theme", group: "learn", screens: ["/"], links: [SUBJECTS], related: ["take-a-quiz"] },
  { slug: "send-a-challenge", group: "rival", screens: ["/challenges"], links: [CHALLENGES], related: ["answer-a-challenge", "see-who-won"] },
  { slug: "answer-a-challenge", group: "rival", screens: ["/challenges"], links: [PROFILE], related: ["send-a-challenge", "see-who-won"] },
  { slug: "see-who-won", group: "rival", screens: ["/profile", "/challenge-results/[challengeId]"], links: [PROFILE], related: ["send-a-challenge", "answer-a-challenge"] },
]

export const HELP_SLUGS = [...HELP_TOPICS.map((topic) => topic.slug), QUESTIONS_SLUG]

/** Pages that already explain themselves: the start page links to them instead of repeating them. */
export const MORE_HELP: (HelpLinkItem & { textKey: string })[] = [
  { href: "/how", labelKey: "common:nav.how", textKey: "more.how" },
  { href: "/translations", labelKey: "common:footer.translations", textKey: "more.translations" },
  { href: "/about", labelKey: "common:nav.about", textKey: "more.about" },
]

export const helpPath = (slug: string) => `/help/${slug}`
