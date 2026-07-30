import type { CSSProperties } from 'react'
import type { TaskKey } from '@/lib/site-config'

export type TaskTheme = {
  kicker: string; note: string; dark: boolean; fontDisplay: string; fontBody: string;
  bg: string; surface: string; raised: string; text: string; muted: string; line: string;
  accent: string; accentSoft: string; onAccent: string; glow: string; radius: string
}

const base = {
  dark: true,
  fontDisplay: "'Archivo Black', Impact, sans-serif",
  fontBody: "'DM Sans', system-ui, sans-serif",
  bg: '#542823', surface: '#61312c', raised: '#3d1b18', text: '#f5f0d8',
  muted: '#c7aa96', line: 'rgba(245,240,216,.25)', accent: '#f5f0d8',
  accentSoft: '#734039', onAccent: '#542823', glow: 'rgba(245,240,216,.08)', radius: '1rem',
} satisfies Omit<TaskTheme, 'kicker' | 'note'>

export const taskThemes: Record<TaskKey, TaskTheme> = {
  article: { ...base, kicker: 'Field notes', note: 'Clear thinking, useful ideas and stories for independent work.' },
  listing: { ...base, kicker: 'Directory', note: 'Independent people, studios and services worth knowing.' },
  classified: { ...base, kicker: 'Open board', note: 'Fresh opportunities, offers and practical ways to collaborate.' },
  image: { ...base, kicker: 'Visual index', note: 'A living wall of work, process and visual inspiration.' },
  sbm: { ...base, kicker: 'Saved links', note: 'Sharp resources collected for your next working session.' },
  pdf: { ...base, kicker: 'Downloads', note: 'Guides, reports and useful reference material.' },
  profile: { ...base, kicker: 'Independent people', note: 'Meet freelancers, makers and specialists doing distinct work.' },
}

export function getTaskTheme(task: TaskKey): TaskTheme { return taskThemes[task] || taskThemes.article }
export function taskThemeStyle(task: TaskKey): CSSProperties {
  const t = getTaskTheme(task)
  return {
    '--tk-bg': t.bg, '--tk-surface': t.surface, '--tk-raised': t.raised, '--tk-text': t.text,
    '--tk-muted': t.muted, '--tk-line': t.line, '--tk-accent': t.accent,
    '--tk-accent-soft': t.accentSoft, '--tk-on-accent': t.onAccent, '--tk-glow': t.glow,
    '--tk-radius': t.radius, '--slot4-accent': t.accent, '--slot4-accent-fill': t.accent,
    '--editable-font-display': t.fontDisplay, '--editable-font-body': t.fontBody, fontFamily: t.fontBody,
  } as CSSProperties
}
