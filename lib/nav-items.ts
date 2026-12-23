// The menu and footer links, as plain data, so the header, the footer and
// scripts/check-help.ts all read the same list.
export const NAV_ITEMS = [
  { href: "/subjects", key: "nav.subjects" },
  { href: "/challenges", key: "nav.challenges" },
  { href: "/leaderboard", key: "nav.leaderboard" },
  { href: "/profile", key: "nav.profile" },
  { href: "/how", key: "nav.how" },
  { href: "/about", key: "nav.about" },
  { href: "/help", key: "nav.help" },
]

export const FOOTER_LINKS = [
  { href: "https://creativecommons.org/licenses/by/4.0/", key: "footer.license", external: true },
  { href: "/help", key: "nav.help", external: false },
  { href: "/about", key: "footer.about", external: false },
  { href: "/translations", key: "footer.translations", external: false },
  { href: "https://github.com/iciso/iqra/blob/main/contribute.md", key: "footer.contribute", external: true },
  { href: "https://github.com/iciso/iqra", key: "footer.github", external: true },
]
