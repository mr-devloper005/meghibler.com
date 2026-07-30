'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableFooter() {
  const tasks = SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'profile')
  const { session, logout } = useEditableLocalAuthSession()

  return (
    <footer className="border-t border-white/20 bg-[var(--editable-footer-bg)] text-[var(--editable-footer-text)]">
      <div className="mx-auto max-w-[var(--editable-container)] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_.65fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.25em] text-white/55">Independent work, in good company</p>
            <Link href="/" className="mt-5 flex max-w-4xl items-center gap-4 sm:gap-6">
              <img src="/favicon.png?v=20260413" alt="" className="h-16 w-16 shrink-0 object-contain sm:h-20 sm:w-20" />
              <span className="editable-display text-5xl leading-[.88] sm:text-7xl lg:text-8xl">{SITE_CONFIG.name}</span>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-white/45">Explore</p>
              <div className="grid gap-3">
                {tasks.map((task) => <Link key={task.key} href={task.route} className="inline-flex items-center gap-1 text-sm font-semibold hover:text-white/60">{task.label}<ArrowUpRight className="h-3.5 w-3.5" /></Link>)}
              </div>
            </div>
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-white/45">Connect</p>
              <div className="grid gap-3 text-sm font-semibold">
                <Link href="/about">About</Link>
                <Link href="/contact">Contact</Link>
                <Link href={session ? '/create' : '/login'}>{session ? 'Create a post' : 'Member login'}</Link>
                {session ? <button type="button" onClick={logout} className="text-left">Logout</button> : null}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-white/20 pt-6 text-xs font-bold uppercase tracking-[.14em] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}</p>
          <p>Make good work. Share what helps.</p>
        </div>
      </div>
    </footer>
  )
}
