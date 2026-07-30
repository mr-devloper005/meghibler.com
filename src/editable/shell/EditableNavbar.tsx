'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Search, X, Plus } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { session, logout } = useEditableLocalAuthSession()
  const navItems = useMemo(
    () => SITE_CONFIG.tasks
      .filter((task) => task.enabled && task.key !== 'profile')
      .map((task) => ({ label: task.label, href: task.route })),
    [],
  )

  const links = [{ label: 'Home', href: '/' }, ...navItems, { label: 'About', href: '/about' }]

  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-[var(--editable-nav-bg)]/95 text-[var(--editable-nav-text)] backdrop-blur-xl">
      <nav className="mx-auto flex min-h-[72px] w-full max-w-[var(--editable-container)] items-center gap-5 px-5 sm:px-8 lg:px-12">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <img src="/favicon.png?v=20260413" alt="" className="h-10 w-10 object-contain" />
          <span className="editable-display text-xl leading-none sm:text-2xl">{SITE_CONFIG.name}</span>
        </Link>

        <div className="mx-auto hidden items-center gap-1 lg:flex">
          {links.slice(0, 6).map((item) => {
            const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`))
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[.15em] transition ${
                  active ? 'bg-[var(--slot4-cream)] text-[var(--slot4-page-bg)]' : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <Link href="/search" aria-label="Search" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition hover:bg-white hover:text-[var(--slot4-page-bg)]">
            <Search className="h-4 w-4" />
          </Link>
          {session ? (
            <>
              <Link href="/create" className="hidden items-center gap-2 rounded-full bg-[var(--slot4-cream)] px-5 py-2.5 text-xs font-bold uppercase tracking-[.12em] text-[var(--slot4-page-bg)] sm:inline-flex">
                <Plus className="h-4 w-4" /> Post
              </Link>
              <button type="button" onClick={logout} className="hidden px-3 text-xs font-bold uppercase tracking-[.12em] text-white/65 sm:block">Logout</button>
            </>
          ) : (
            <Link href="/login" className="hidden rounded-full bg-[var(--slot4-cream)] px-5 py-2.5 text-xs font-bold uppercase tracking-[.12em] text-[var(--slot4-page-bg)] sm:block">
              Join in
            </Link>
          )}
          <button type="button" onClick={() => setOpen(!open)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 lg:hidden" aria-label="Toggle menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-white/20 bg-[var(--slot4-page-bg)] px-5 py-5 lg:hidden">
          <form action="/search" className="mb-5 flex rounded-full bg-[var(--slot4-cream)] p-1 text-[var(--slot4-page-bg)]">
            <input name="q" placeholder="Search the index" className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm outline-none" />
            <button aria-label="Submit search" className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--slot4-page-bg)] text-white"><Search className="h-4 w-4" /></button>
          </form>
          <div className="grid grid-cols-2 gap-2">
            {links.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-xl border border-white/20 px-4 py-3 text-sm font-bold uppercase">{item.label}</Link>)}
            {!session ? <Link href="/signup" onClick={() => setOpen(false)} className="rounded-xl bg-[var(--slot4-cream)] px-4 py-3 text-sm font-bold uppercase text-[var(--slot4-page-bg)]">Sign up</Link> : null}
          </div>
        </div>
      ) : null}
    </header>
  )
}
