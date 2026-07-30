import type { CSSProperties } from 'react'

export const editableRootStyle = {
  '--slot4-page-bg': '#542823',
  '--slot4-page-text': '#f5f0d8',
  '--slot4-panel-bg': '#69352f',
  '--slot4-surface-bg': '#f5f0d8',
  '--slot4-muted-text': '#c7aa96',
  '--slot4-soft-muted-text': '#9f776c',
  '--slot4-accent': '#f5f0d8',
  '--slot4-accent-fill': '#f5f0d8',
  '--slot4-accent-soft': '#734039',
  '--slot4-on-accent': '#542823',
  '--slot4-dark-bg': '#301411',
  '--slot4-dark-text': '#f5f0d8',
  '--slot4-media-bg': '#351714',
  '--slot4-cream': '#f5f0d8',
  '--slot4-warm': '#61312c',
  '--slot4-lavender': '#f5f0d8',
  '--slot4-gray': '#69352f',
  '--slot4-body-gradient': 'none',
  '--editable-page-bg': '#542823',
  '--editable-page-text': '#f5f0d8',
  '--editable-container': '1440px',
  '--editable-border': 'rgba(245,240,216,.28)',
  '--editable-nav-bg': '#542823',
  '--editable-nav-text': '#f5f0d8',
  '--editable-nav-active': '#f5f0d8',
  '--editable-nav-active-text': '#542823',
  '--editable-cta-bg': '#f5f0d8',
  '--editable-cta-text': '#542823',
  '--editable-search-bg': '#f5f0d8',
  '--editable-footer-bg': '#2f1512',
  '--editable-footer-text': '#f5f0d8',
} as CSSProperties

export const editablePalette = {
  pageBg: 'bg-[var(--slot4-page-bg)]', pageText: 'text-[var(--slot4-page-text)]',
  panelBg: 'bg-[var(--slot4-panel-bg)]', panelText: 'text-[var(--slot4-page-bg)]',
  surfaceBg: 'bg-[var(--slot4-surface-bg)]', surfaceText: 'text-[var(--slot4-page-bg)]',
  mutedText: 'text-[var(--slot4-muted-text)]', softMutedText: 'text-[var(--slot4-soft-muted-text)]',
  accentText: 'text-[var(--slot4-accent)]', accentBg: 'bg-[var(--slot4-accent-fill)]',
  accentSoftBg: 'bg-[var(--slot4-accent-soft)]', accentSoftText: 'text-[var(--slot4-accent)]',
  onAccentText: 'text-[var(--slot4-on-accent)]', darkBg: 'bg-[var(--slot4-dark-bg)]',
  darkText: 'text-[var(--slot4-dark-text)]', mediaBg: 'bg-[var(--slot4-media-bg)]',
  creamBg: 'bg-[var(--slot4-cream)]', warmBg: 'bg-[var(--slot4-warm)]',
  lavenderBg: 'bg-[var(--slot4-lavender)]', grayBg: 'bg-[var(--slot4-gray)]',
  border: 'border-[var(--editable-border)]', darkBorder: 'border-white/20',
  shadow: 'shadow-[0_18px_50px_rgba(35,12,10,.18)]',
  shadowStrong: 'shadow-[0_28px_80px_rgba(20,8,7,.35)]',
  overlay: 'bg-[linear-gradient(180deg,transparent,rgba(35,12,10,.84))]',
} as const

export const editableDesignContract = {
  shell: { page: `min-h-screen ${editablePalette.pageBg} ${editablePalette.pageText}`, section: 'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12', sectionY: 'py-16 sm:py-24 lg:py-32' },
  layout: { safeGrid: 'grid gap-6 md:grid-cols-2 xl:grid-cols-3', featureGrid: 'grid gap-10 lg:grid-cols-2 lg:items-center', rail: 'flex snap-x gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden', minRailCard: 'w-[260px] shrink-0 snap-start sm:w-[300px]' },
  type: { eyebrow: 'text-xs font-bold uppercase tracking-[0.24em]', heroTitle: 'text-5xl leading-[.9] sm:text-7xl lg:text-8xl', sectionTitle: 'text-4xl leading-[.95] sm:text-6xl', body: 'text-base leading-8' },
  surface: { card: 'rounded-[1.1rem] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] text-[var(--slot4-page-bg)]', soft: 'rounded-[1.1rem] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)]', dark: 'rounded-[1.1rem] bg-[var(--slot4-dark-bg)] text-[var(--slot4-dark-text)]' },
  button: {
    primary: 'inline-flex items-center justify-center gap-2 rounded-full bg-[var(--slot4-accent-fill)] px-6 py-3 text-sm font-bold uppercase tracking-[.12em] text-[var(--slot4-on-accent)] transition hover:-translate-y-1',
    secondary: 'inline-flex items-center justify-center gap-2 rounded-full border border-[var(--editable-border)] px-6 py-3 text-sm font-bold uppercase tracking-[.12em] transition hover:bg-white/10',
    accent: 'inline-flex items-center justify-center gap-2 rounded-full bg-[var(--slot4-accent-fill)] px-6 py-3 text-sm font-bold text-[var(--slot4-on-accent)] transition hover:-translate-y-1',
  },
  media: { frame: 'relative overflow-hidden rounded-[1rem] bg-[var(--slot4-media-bg)]', ratio: 'aspect-[3/4]' },
  motion: { lift: 'transition duration-500 hover:-translate-y-2 hover:rotate-[.4deg] hover:shadow-[0_26px_60px_rgba(20,8,7,.28)]', fade: 'transition duration-300 hover:opacity-75' },
} as const

export const aiLayoutRules = ['Keep dynamic post data intact.', 'Use postHref() for task routes.', 'Keep layouts responsive and safe with missing media.'] as const
