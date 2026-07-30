import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Search, Sparkles } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { getEditableCategory, getEditableExcerpt, getEditablePostImage, postHref } from '@/editable/cards/PostCards'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const wrap = 'mx-auto w-full max-w-[var(--editable-container)] px-5 sm:px-8 lg:px-12'

function poolOf(posts: SitePost[], timeSections: HomeTimeSection[]) {
  const seen = new Set<string>()
  return [...posts, ...timeSections.flatMap((section) => section.posts)].filter((post) => {
    const key = post.slug || post.id || post.title
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function numberOf(index: number) {
  return String(index + 1).padStart(3, '0').split('')
}

function NumberMark({ index, inverse = false }: { index: number; inverse?: boolean }) {
  return (
    <span className="inline-flex gap-1" aria-hidden="true">
      {numberOf(index).map((digit, i) => (
        <span key={`${digit}-${i}`} className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs font-bold ${inverse ? 'border-[var(--slot4-page-bg)]' : 'border-current'}`}>{digit}</span>
      ))}
    </span>
  )
}

export function EditableHomeHero({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = poolOf(posts, timeSections)
  const lead = pool[0]
  const image = lead ? getEditablePostImage(lead) : '/placeholder.svg?height=1200&width=1200'
  const title = lead?.title || 'Make your next move count'

  return (
    <section className="relative min-h-[calc(100svh-72px)] overflow-hidden border-b border-white/20">
      <div className="absolute inset-0">
        <img src={image} alt="" className="h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(45,18,15,.93),rgba(63,27,23,.48)_55%,rgba(45,18,15,.82))]" />
      </div>
      <div className={`relative flex min-h-[calc(100svh-72px)] flex-col justify-between py-8 sm:py-12 ${wrap}`}>
        <div className="flex items-start justify-between gap-4 text-xs font-bold uppercase tracking-[.16em]">
          <span>Independent<br />work journal</span>
          <span className="text-center"><NumberMark index={pool.length || 0} /><br />ideas for your next move</span>
          <span className="hidden text-right sm:block">Built for<br />freelancers</span>
        </div>
        <div className="max-w-5xl py-20">
          <p className="mb-5 text-xs font-bold uppercase tracking-[.25em] text-white/65">Featured now</p>
          <h1 className="editable-display text-balance text-5xl leading-[.87] sm:text-7xl lg:text-[7.5rem]">{title}</h1>
          <div className="mt-8 flex flex-wrap gap-3">
            {lead ? <Link href={postHref('profile', lead, primaryRoute)} className="rounded-full bg-[var(--slot4-cream)] px-6 py-3 text-sm font-bold uppercase tracking-[.1em] text-[var(--slot4-page-bg)]">Meet the story</Link> : null}
            <Link href={primaryRoute} className="rounded-full border border-white/40 px-6 py-3 text-sm font-bold uppercase tracking-[.1em]">Explore the index</Link>
          </div>
        </div>
        <form action="/search" className="ml-auto flex w-full max-w-xl items-center rounded-full border border-white/35 bg-black/15 p-1.5 backdrop-blur-sm">
          <Search className="ml-4 h-4 w-4 text-white/65" />
          <input name="q" placeholder="Search people, skills and ideas" className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-white/55" />
          <button className="rounded-full bg-[var(--slot4-cream)] px-5 py-2 text-xs font-bold uppercase tracking-[.1em] text-[var(--slot4-page-bg)]">Find it</button>
        </form>
      </div>
    </section>
  )
}

export function EditableStoryRail({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = poolOf(posts, timeSections).slice(0, 8)
  if (!pool.length) return null
  return (
    <section className="paper-grain overflow-hidden py-20 text-[var(--slot4-page-bg)] sm:py-28">
      <div className={wrap}>
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[.25em]">A living directory of independent work</p>
          <h2 className="editable-display mt-4 text-5xl sm:text-7xl">People worth knowing</h2>
        </div>
      </div>
      <div className="mt-12 flex snap-x gap-6 overflow-x-auto px-[max(1.25rem,calc((100vw-1440px)/2))] pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {pool.map((post, index) => {
          const image = getEditablePostImage(post)
          const href = postHref('profile', post, primaryRoute)
          return index % 2 === 0 ? (
            <Link key={post.id || post.slug} href={href} className="group min-h-[460px] w-[280px] shrink-0 snap-center overflow-hidden rounded-xl bg-[var(--slot4-page-bg)] text-[var(--slot4-cream)] sm:w-[320px]">
              <div className="p-5"><NumberMark index={index} /><p className="mt-5 line-clamp-4 text-xl font-bold uppercase leading-tight">{post.title}</p></div>
              <div className="mt-auto h-[270px] overflow-hidden"><img src={image} alt={post.title || 'Post image'} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
            </Link>
          ) : (
            <Link key={post.id || post.slug} href={href} className="corner-fold group flex min-h-[460px] w-[280px] shrink-0 snap-center flex-col rounded-xl border border-[var(--slot4-page-bg)] bg-[var(--slot4-cream)] p-6 sm:w-[320px]">
              <NumberMark index={index} inverse />
              <h3 className="editable-display mt-6 text-3xl leading-[.95]">{post.title}</h3>
              <p className="mt-auto pr-12 text-xs font-bold uppercase tracking-[.12em]">{getEditableCategory(post)}</p>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export function EditableMagazineSplit({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = poolOf(posts, timeSections).slice(0, 9)
  if (!pool.length) return null
  const featured = pool[0]
  return (
    <section className="border-y border-white/20 py-20 sm:py-28">
      <div className={wrap}>
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-bold uppercase tracking-[.25em]">No fluff. Just useful perspective.</p>
          <h2 className="editable-display mt-5 text-5xl leading-[.9] sm:text-7xl">Fresh reasons to keep making</h2>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-white/70">Ideas, practical resources and honest profiles for people building their own working life.</p>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
          <Link href={postHref(primaryTask, featured, primaryRoute)} className="group relative min-h-[620px] overflow-hidden rounded-2xl border border-white/20">
            <img src={getEditablePostImage(featured)} alt={featured.title || 'Featured post'} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_20%,rgba(31,11,10,.94))]" />
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[.22em] text-white/65">The big read</p>
              <h3 className="editable-display mt-4 max-w-3xl text-4xl leading-[.92] sm:text-6xl">{featured.title}</h3>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/70">{getEditableExcerpt(featured, 180) || 'Open the full story for ideas, context and practical details.'}</p>
            </div>
          </Link>
          <div className="grid gap-5">
            {pool.slice(1, 4).map((post) => (
              <Link key={post.id || post.slug} href={postHref(primaryTask, post, primaryRoute)} className="group grid min-h-[190px] grid-cols-[125px_1fr] overflow-hidden rounded-2xl border border-white/20 bg-white/[.035] sm:grid-cols-[180px_1fr]">
                <img src={getEditablePostImage(post)} alt={post.title || 'Post image'} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="flex min-w-0 flex-col justify-between p-5">
                  <div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-white/55">{getEditableCategory(post)}</p><h3 className="editable-display mt-2 line-clamp-3 text-2xl leading-[.98]">{post.title}</h3></div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase">Open <ArrowUpRight className="h-3.5 w-3.5" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function EditableTimeCollections({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const sections = timeSections.length ? timeSections : [{ key: 'latest', posts: posts.slice(0, 8), href: primaryRoute }]
  return (
    <>
      {sections.filter((section) => section.posts.length).map((section, sectionIndex) => (
        <section key={section.key} className={sectionIndex % 2 ? 'paper-grain py-20 text-[var(--slot4-page-bg)] sm:py-28' : 'py-20 sm:py-28'}>
          <div className={wrap}>
            <div className="flex flex-col gap-5 border-b border-current/25 pb-7 sm:flex-row sm:items-end sm:justify-between">
              <div><p className="text-xs font-bold uppercase tracking-[.22em]">{sectionIndex === 0 ? 'New this week' : 'From the index'}</p><h2 className="editable-display mt-3 text-4xl sm:text-6xl">{sectionIndex === 0 ? 'Keep on your radar' : 'More to explore'}</h2></div>
              <Link href={section.href || primaryRoute} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em]">See everything <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="mt-8 divide-y divide-current/20">
              {section.posts.slice(0, 6).map((post, index) => (
                <Link key={post.id || post.slug} href={postHref(primaryTask, post, primaryRoute)} className="group grid gap-4 py-6 sm:grid-cols-[70px_1fr_180px_auto] sm:items-center">
                  <span className="font-mono text-sm opacity-55">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="editable-display text-2xl leading-none sm:text-3xl">{post.title}</h3>
                  <span className="text-xs font-bold uppercase tracking-[.14em] opacity-60">{getEditableCategory(post)}</span>
                  <ArrowUpRight className="h-5 w-5 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  )
}

export function EditableHomeCta() {
  return (
    <section id="get-app" className="paper-grain py-20 text-[var(--slot4-page-bg)] sm:py-28">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center`}>
        <h2 className="editable-display text-5xl leading-[.88] sm:text-7xl">Put your work in the room</h2>
        <div>
          <p className="max-w-xl text-lg font-semibold leading-8">Share a profile, publish an image, or add a useful resource. Make it easier for the right people to find what you do.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/create" className="inline-flex items-center gap-2 rounded-full bg-[var(--slot4-page-bg)] px-6 py-3 text-sm font-bold uppercase tracking-[.1em] text-[var(--slot4-cream)]"><Sparkles className="h-4 w-4" /> Add your work</Link>
            <Link href="/contact" className="rounded-full border border-[var(--slot4-page-bg)] px-6 py-3 text-sm font-bold uppercase tracking-[.1em]">Talk to us</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
