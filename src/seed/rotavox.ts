import { richText } from './lexical'

/**
 * Rotavox case study.
 *
 * Content aligned to the live product at https://rotavox.com ("Program your sound") and to the
 * Rotavox brand kit (~/a/rotavox/brand/BRAND.md, 2026-11-20): AutoDJ is never called random or
 * shuffle, the beta is "free during the beta" (no waitlist, no prices), and "Cockpit" is a
 * retired name. Status is the beta, NOT "in production". The query-trace, decision-
 * log and architecture diagram are intentionally omitted rather than invented — author them
 * in Payload when ready. ⚠ the stack is still a draft to confirm/replace.
 */
export const rotavoxCaseStudySeed = {
  role: 'Founder, architect, designer, sole engineer',
  timeline: '2026 — present',
  status: 'In beta · free during the beta',
  hook: 'Rotavox programs the music. Your DJ plays it. Build your clocks and rules once, and it writes every hour of your week, timed to end on the hour.',
  // ⚠ draft stack — confirm/replace in Payload.
  stack: [
    { value: 'TypeScript' },
    { value: 'React' },
    { value: 'Node' },
    { value: 'Postgres' },
  ],
  identityNote: 'Ink ground, a volt signal — and volt only ever on ink. The colour of this page.',
  problem: {
    drop: "AutoDJ rotates. It doesn't schedule.",
    body: richText([
      'Programmed stations run format clocks, keep the same artists and titles apart, change the sound by daypart, and rotate their library across gold, recurrent and current categories on purpose. That kind of scheduling has always lived in expensive, aging desktop software. Rotavox brings it to independent stations as software that feels like this decade: approved logs play live in RadioDJ through the Rotavox Runner, and stations on other playout systems export each log as a file.',
    ]),
  },
  built: [
    {
      lead: 'Format clocks',
      body: 'a visual hour layout — lay out exactly what airs, and when, for every hour of the week.',
    },
    {
      lead: 'Separation rules',
      body: 'enforced artist, title and tempo separation, so nothing you care about repeats too soon.',
    },
    {
      lead: 'Dayparting',
      body: 'a distinct clock per time period, so the morning never sounds like the middle of the night.',
    },
    {
      lead: 'Category rotation',
      body: 'gold, recurrent and current categories, each rotated on purpose and measured against its own turnover target.',
    },
    {
      lead: 'History-aware scheduling',
      body: 'every placement reads what already aired across the surrounding hours and days, and a dry-run preview lets you see the schedule before it airs.',
    },
    {
      lead: 'Platform integration',
      body: 'approved logs play live in RadioDJ through the Rotavox Runner, a small Windows app; stations on any other playout system export each log as a file.',
    },
  ],
  results: [
    { value: '3', label: 'rotation pools — gold, recurrent, current' },
    { value: '1', label: 'station on air every day: The BOLT' },
    { value: '1', label: 'engineer, from the scheduler to rotavox.com' },
  ],
  resultsCaveat:
    'Rotavox is free during the beta: request access at rotavox.com. Real usage numbers replace these as more stations come on air.',
  interface: {
    mode: 'show' as const,
    note: 'Hard crops of Rotavox (app.rotavox.com) running The BOLT: real clocks, a real grid, and a log on air.',
  },
}

/** Rotavox app screenshots (src/seed/assets/rotavox), uploaded by the seed and wired into `screens`. */
export const rotavoxScreenFiles = [
  { file: 'rotavox/rotavox-week-grid.png', alt: 'Week grid — which clock plays each hour, across a two-week rotation' },
  { file: 'rotavox/rotavox-airing-log.png', alt: 'An airing log — projected vs. actual air time, item by item' },
  { file: 'rotavox/rotavox-format-clock.png', alt: 'A format clock — every position in the hour, with its fallback' },
  { file: 'rotavox/rotavox-categories.png', alt: 'Categories — each pool’s turnover against its target' },
]
