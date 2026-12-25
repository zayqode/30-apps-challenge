/**
 * Five-color cycle by day. With 2, 3 or 6 columns, no two adjacent tiles
 * (side by side or stacked) share a color. A 4- or 5-column grid needs a recheck.
 */
const cycle = [
  { bg: 'bg-brand-pink', card: 'bg-brand-pink text-ink' },
  { bg: 'bg-brand-teal', card: 'bg-brand-teal text-on-dark' },
  { bg: 'bg-brand-lavender', card: 'bg-brand-lavender text-ink' },
  { bg: 'bg-brand-peach', card: 'bg-brand-peach text-ink' },
  { bg: 'bg-brand-ochre', card: 'bg-brand-ochre text-ink' },
]

export const colorOfDay = (day: number) => cycle[(day - 1) % cycle.length]
