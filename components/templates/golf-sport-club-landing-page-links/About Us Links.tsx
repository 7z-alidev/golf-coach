/**
 * Happening — tee-time intro, featured event photo, this week's events (click to select, + to add)
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode, type SVGProps } from 'react'

/* ---------- Fonts & images ---------- */
const FONT_URL = 'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700&display=swap'
const FEATURED_PHOTO = 'https://cdn.jiro.build/Golf/w1.webp'

/* ---------- Content ---------- */
const LABEL = '[ One club. Endless rounds. ]'
const SINCE = { word: 'Since', digits: ['9', '8'] }
const HEADING = ['There’s Always A', 'Tee Time Open.']
const BODY = 'Golf can be competitive, but it shouldn’t feel exclusive. Our club is built around good rounds, good etiquette, and genuine connections—on and off the course.'
const BUTTON = { label: 'See full calendar', href: '#calendar' }
const LIVE_TAG = 'This week'
const SUBHEADING = 'What’s Happening On The Course'
const WEEK = '[ Oct 20 — Oct 26 ]'

type Event = { day: string; date: string; title: string; meta: string; featuredMeta: string; spots: number }
const EVENTS: Event[] = [
  { day: 'Mon', date: '20', title: 'Ladies’ Nine', meta: '8:00 AM · Social', featuredMeta: 'Every Monday · 8:00 AM · Front nine', spots: 6 },
  { day: 'Wed', date: '22', title: 'Short Game Clinic', meta: '6:00 PM · Lesson', featuredMeta: 'Wednesday · 6:00 PM · Practice green', spots: 4 },
  { day: 'Thu', date: '23', title: 'Twilight Nines', meta: '5:30 PM · Social', featuredMeta: 'Every Thursday · 5:30 PM · Back nine', spots: 8 },
  { day: 'Sat', date: '25', title: 'Saturday Scramble', meta: '7:30 AM · Event', featuredMeta: 'Saturday · 7:30 AM · Shotgun start', spots: 12 },
]
/** Index of the event highlighted on load (Twilight Nines in the design). */
const DEFAULT_EVENT = 2

const micro = 'text-[12px] font-medium uppercase leading-[1.3]'
const upper = 'text-[16px] font-medium uppercase leading-[1.28] tracking-[-0.003em]'

function SinceBadge() {
  return (
    <div className="flex items-center gap-[4px]">
      <span className={`flex h-[40.4px] items-center rounded-full border-[1.2px] border-[#0F2A1E] px-[14px] text-[#0F2A1E] ${upper}`}>{SINCE.word}</span>
      {SINCE.digits.map((d, n) => (
        <span key={n} className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#0F2A1E] text-[17px] font-medium leading-[1.3] text-[#D4F05A] transition-transform duration-500 hover:rotate-[360deg]">
          {d}
        </span>
      ))}
    </div>
  )
}

/** Photo with the "This week" tag and the glass card showing the selected event. */
function Featured({ ev, className = '', compact = false }: { ev: Event; className?: string; compact?: boolean }) {
  return (
    <div className={`group relative overflow-hidden rounded-[22px] ${className}`}>
      <img src={FEATURED_PHOTO} alt="Golfer teeing off beside a links bunker" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
      <span className={`absolute left-[20px] top-[20px] flex h-[30px] items-center gap-[8px] rounded-full bg-[#D4F05A] pl-[10px] pr-[14px] text-[#0F2A1E] ${micro}`}>
        <span className="relative flex h-[8px] w-[8px]">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#0F2A1E]/60" />
          <span className="relative h-[8px] w-[8px] rounded-full bg-[#0F2A1E]" />
        </span>
        {LIVE_TAG}
      </span>
      <div className={`absolute flex ${compact ? 'inset-x-[12px] bottom-[12px]' : 'bottom-[20px] left-[20px] right-[20px]'}`}>
        <div className={`flex max-w-full rounded-[16px] border border-[#F5F1E8]/25 bg-[#0F2A1E]/55 text-[#F5F1E8] backdrop-blur-[12px] ${compact ? 'w-full flex-wrap items-center gap-x-[14px] gap-y-[10px] p-[14px]' : 'items-center gap-[18px] px-[20px] py-[16px]'}`}>
          <CloverIcon size={28} className="shrink-0" />
          <Swap as="div" key={ev.title} className={`flex min-w-0 flex-col gap-[2px] ${compact ? 'basis-[calc(100%-42px)]' : ''}`}>
            <span className="text-[20px] font-medium leading-[1.25] tracking-[-0.01em]">{ev.title}</span>
            <span className="text-[15px] leading-[1.45] tracking-[-0.003em] opacity-75">{ev.featuredMeta}</span>
          </Swap>
          <Swap key={`s${ev.title}`} className={`shrink-0 ${compact ? 'ml-[42px]' : ''} whitespace-nowrap rounded-full border border-[#F5F1E8]/50 px-[12px] py-[6px] ${micro}`}>{ev.spots} spots left</Swap>
        </div>
      </div>
    </div>
  )
}

function EventCard({ ev, active, added, onSelect, onToggle }: { ev: Event; active: boolean; added: boolean; onSelect: () => void; onToggle: () => void }) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={active}
      onClick={onSelect}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onSelect())}
      className={`flex h-[112px] w-full cursor-pointer items-center gap-[16px] rounded-[18px] border p-[18px] text-left transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:shadow-[0_14px_30px_-16px_rgba(9,28,20,0.35)] ${
        active ? 'border-[#0F2A1E] bg-[#0F2A1E]' : 'border-[#D9D5C7] bg-white'
      }`}
    >
      <span className={`flex h-[76px] w-[64px] shrink-0 flex-col items-center justify-center rounded-[12px] text-[#0F2A1E] transition-colors duration-500 ${active ? 'bg-[#D4F05A]' : 'bg-[#E9DEC8]'}`}>
        <span className={micro}>{ev.day}</span>
        <span className="text-[28px] font-medium leading-[1.2] tracking-[-0.015em]">{ev.date}</span>
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-[6px]">
        <span className={`truncate text-[17px] font-medium leading-[1.3] tracking-[-0.005em] transition-colors duration-500 ${active ? 'text-[#F5F1E8]' : 'text-[#0F2A1E]'}`}>{ev.title}</span>
        <span className={`text-[15px] leading-[1.45] tracking-[-0.003em] transition-colors duration-500 ${active ? 'text-[#F5F1E8]/70' : 'text-[#6F7D72]'}`}>{ev.meta}</span>
      </span>
      <button
        onClick={(e) => {
          e.stopPropagation()
          onToggle()
        }}
        aria-label={added ? `Remove ${ev.title} from my calendar` : `Add ${ev.title} to my calendar`}
        aria-pressed={added}
        className={`flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full text-[#0F2A1E] transition-all duration-300 hover:scale-110 active:scale-95 ${
          active || added ? 'bg-[#D4F05A]' : 'border-[1.2px] border-[#D9D5C7] hover:border-[#0F2A1E]'
        }`}
      >
        <Swap key={String(added)} from="translateY(60%)">{added ? <CheckIcon size={16} /> : <PlusIcon size={16} />}</Swap>
      </button>
    </div>
  )
}

function useEvents() {
  const [active, setActive] = useState(DEFAULT_EVENT)
  const [added, setAdded] = useState<Set<number>>(new Set())
  const toggle = (i: number) =>
    setAdded((s) => {
      const n = new Set(s)
      if (n.has(i)) n.delete(i)
      else n.add(i)
      return n
    })
  return { active, setActive, added, toggle }
}

function HappeningDesktop() {
  const { active, setActive, added, toggle } = useEvents()
  return (
    <Artboard id="happening" height={926} className="bg-[#F5F1E8]">
      <div className="relative h-[926px] w-[1440px] bg-[#F5F1E8] text-[#0F2A1E]">
        <Reveal as="p" style={at(48, 72)} className={`whitespace-nowrap text-[#2E8E5A] ${upper}`}>{LABEL}</Reveal>
        <Reveal style={at(1227.6, 62)} delay={100}><SinceBadge /></Reveal>
        <div style={at(48, 124, 1344, 1)} className="bg-[#D9D5C7]" />

        <Reveal as="h2" style={at(48, 168, 560)} delay={150} className="text-[72px] font-bold leading-[0.96] tracking-[-0.04em]">
          {HEADING.map((l) => <span key={l} className="block whitespace-nowrap">{l}</span>)}
        </Reveal>
        <Reveal as="p" style={at(48, 334, 520)} delay={250} className="text-[22px] leading-[1.3] tracking-[-0.01em] text-[#6F7D72]">{BODY}</Reveal>
        <Reveal style={at(48, 457)} delay={320}>
          <Button variant="pine" href={BUTTON.href} className="h-[64px] px-[32px] text-[17px] font-medium leading-[1.3] tracking-[-0.005em]">{BUTTON.label}</Button>
        </Reveal>

        <Reveal style={at(680, 168, 712, 470)} delay={200}>
          <Featured ev={EVENTS[active]} className="h-[470px] w-[712px]" />
        </Reveal>

        <Reveal as="h3" style={at(48, 690)} className="whitespace-nowrap text-[28px] font-medium leading-[1.2] tracking-[-0.015em]">{SUBHEADING}</Reveal>
        <Reveal as="p" style={at(1192, 696, 200)} delay={100} className={`text-right text-[#2E8E5A] ${upper}`}>{WEEK}</Reveal>

        {EVENTS.map((ev, i) => (
          <Reveal key={ev.title} style={at(48 + i * 340, 754, 324, 112)} delay={i * 100}>
            <EventCard ev={ev} active={i === active} added={added.has(i)} onSelect={() => setActive(i)} onToggle={() => toggle(i)} />
          </Reveal>
        ))}
      </div>
    </Artboard>
  )
}

function HappeningMobile() {
  const { active, setActive, added, toggle } = useEvents()
  return (
    <section id="happening" className="bg-[#F5F1E8] px-5 py-14 text-[#0F2A1E]">
      <div className="flex items-center justify-between gap-3 border-b border-[#D9D5C7] pb-5">
        <p className="text-[13px] font-medium uppercase text-[#2E8E5A]">{LABEL}</p>
        <div className="origin-right scale-[0.85]"><SinceBadge /></div>
      </div>
      <Reveal as="h2" className="mt-8 text-[44px] font-bold leading-[0.96] tracking-[-0.04em]">{HEADING.join(' ')}</Reveal>
      <Reveal as="p" delay={100} className="mt-5 text-[18px] leading-[1.35] tracking-[-0.01em] text-[#6F7D72]">{BODY}</Reveal>
      <Reveal className="mt-7">
        <Button variant="pine" href={BUTTON.href} className="h-[56px] px-7 text-[16px] font-medium">{BUTTON.label}</Button>
      </Reveal>
      <Reveal className="mt-10">
        <Featured ev={EVENTS[active]} compact className="aspect-[4/5] w-full" />
      </Reveal>
      <div className="mt-12 flex items-end justify-between gap-3">
        <h3 className="text-[24px] font-medium leading-[1.2] tracking-[-0.015em]">{SUBHEADING}</h3>
        <p className="shrink-0 text-[12px] font-medium uppercase text-[#2E8E5A]">{WEEK}</p>
      </div>
      <div className="mt-6 flex flex-col gap-3">
        {EVENTS.map((ev, i) => (
          <Reveal key={ev.title} delay={i * 80}>
            <EventCard ev={ev} active={i === active} added={added.has(i)} onSelect={() => setActive(i)} onToggle={() => toggle(i)} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default function Happening() {
  return <Responsive desktop={<HappeningDesktop />} mobile={<HappeningMobile />} />
}

/* ------------------------------------------------------------------
   Section-local helpers — kept in this file so the section is 100% self-contained
   ------------------------------------------------------------------ */

/* Desktop frame: 1600px wide. The Figma frames are 1440px, so the Figma numbers are kept as-is
   inside a 1440 layer that is fitted to the 1600 frame (×1600/1440). Scale = clientWidth / 1600. */
const FRAME_W = 1600
const FIGMA_W = 1440
const FIT = FRAME_W / FIGMA_W

function useViewportWidth() {
  const read = () => (typeof document === 'undefined' ? FRAME_W : document.documentElement.clientWidth)
  const [w, setW] = useState(read)
  useEffect(() => {
    const on = () => setW(read())
    on()
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return w
}

function useDesignScale() {
  return useViewportWidth() / FRAME_W
}

function useIsDesktop() {
  return useViewportWidth() >= 768
}

/** Absolute position with the exact Figma numbers. */
function at(left: number, top: number, width?: number, height?: number): CSSProperties {
  return { position: 'absolute', left, top, width, height }
}

/** Fixed 1600px frame (height = Figma height × 1600/1440), scaled to the viewport width. Children use Figma (1440) coordinates. */
function Artboard({ height, className = '', id, children }: { height: number; className?: string; id?: string; children: ReactNode }) {
  const s = useDesignScale()
  const frameH = height * FIT
  return (
    <section id={id} className={`relative w-full overflow-hidden ${className}`} style={{ height: frameH * s }}>
      <div className="absolute left-0 top-0" style={{ width: FRAME_W, height: frameH, transform: `scale(${s})`, transformOrigin: 'top left' }}>
        <div className="relative" style={{ width: FIGMA_W, height, transform: `scale(${FIT})`, transformOrigin: 'top left' }}>
          {children}
        </div>
      </div>
    </section>
  )
}

/** Picks the desktop artboard or the mobile layout, loads the fonts and sets the base font + colour. */
function Responsive({ desktop, mobile }: { desktop: ReactNode; mobile: ReactNode }) {
  useGoogleFonts()
  return <div className="font-['Archivo',sans-serif] text-[#0F2A1E] antialiased">{useIsDesktop() ? desktop : mobile}</div>
}

/** Adds the Google Fonts stylesheet to <head> once. */
function useGoogleFonts() {
  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_URL}"]`)) return
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = FONT_URL
    document.head.appendChild(link)
  }, [])
}

const EASE = 'cubic-bezier(0.16,1,0.3,1)'

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Rise + scale + blur-in; replays every time the element re-enters the viewport. */
function Reveal({ children, delay = 0, as: Tag = 'div', className = '', style }: { children: ReactNode; delay?: number; as?: ElementType; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)
  const [still] = useState(prefersReducedMotion)
  useEffect(() => {
    const el = ref.current
    if (!el || still) return
    const io = new IntersectionObserver(([e]) => setShown(e.isIntersecting), { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [still])
  const on = still || shown
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: on ? 1 : 0,
        transform: on ? 'none' : 'translateY(64px) scale(0.96)',
        filter: on ? 'none' : 'blur(12px)',
        transition: still ? 'none' : `opacity 1100ms ${EASE} ${delay}ms, transform 1100ms ${EASE} ${delay}ms, filter 1100ms ${EASE} ${delay}ms`,
      }}
    >
      {children}
    </Tag>
  )
}

/** Animates its content in when it mounts (give it a changing `key` to replay). */
function Swap({ children, className = '', from = 'translateY(10px)', as: Tag = 'span' }: { children: ReactNode; className?: string; from?: string; as?: ElementType }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    ref.current?.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(0.16,1,0.3,1)', fill: 'both' })
  }, [from])
  return <Tag ref={ref} className={className}>{children}</Tag>
}

const BUTTON_VARIANTS = {
  lime: { base: 'bg-[#D4F05A] text-[#0F2A1E]', sweep: 'bg-[#0F2A1E]', hover: 'text-[#D4F05A]' },
  cream: { base: 'bg-[#F5F1E8] text-[#0F2A1E]', sweep: 'bg-[#0F2A1E]', hover: 'text-[#F5F1E8]' },
  pine: { base: 'bg-[#0F2A1E] text-[#F5F1E8]', sweep: 'bg-[#D4F05A]', hover: 'text-[#0F2A1E]' },
}

/** Pill button: fill sweeps in from the left, label rolls up, button lifts; shrinks on click. */
function Button({ children, variant = 'lime', href = '#join', className = '' }: { children: ReactNode; variant?: keyof typeof BUTTON_VARIANTS; href?: string; className?: string }) {
  const v = BUTTON_VARIANTS[variant]
  const ease = 'ease-[cubic-bezier(0.16,1,0.3,1)]'
  return (
    <a
      href={href}
      className={`group/btn relative isolate inline-flex items-center justify-center overflow-hidden whitespace-nowrap rounded-full transition-[transform,box-shadow] duration-[450ms] ${ease} hover:-translate-y-[3px] hover:shadow-[0_14px_30px_-12px_rgba(9,28,20,0.45)] active:scale-[0.97] ${v.base} ${className}`}
    >
      <span aria-hidden className={`absolute inset-0 -z-10 origin-left scale-x-0 transition-transform duration-[550ms] ${ease} group-hover/btn:scale-x-100 ${v.sweep}`} />
      <span className="relative block overflow-hidden">
        <span className={`block transition-transform duration-[550ms] ${ease} group-hover/btn:-translate-y-[105%]`}>{children}</span>
        <span aria-hidden className={`absolute left-0 top-0 block w-full translate-y-[105%] transition-transform duration-[550ms] ${ease} group-hover/btn:translate-y-0 ${v.hover}`}>
          {children}
        </span>
      </span>
    </a>
  )
}

type IconProps = SVGProps<SVGSVGElement> & { size?: number; stroke?: number }

function CheckIcon({ size = 18, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="m4.5 9.4 3 3 6-6.8" />
    </svg>
  )
}

function CloverIcon({ size = 30, color = '#D4F05A', ...p }: IconProps & { color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" fill={color} {...p}>
      <circle cx="10.25" cy="10.25" r="5.25" />
      <circle cx="19.75" cy="10.25" r="5.25" />
      <circle cx="10.25" cy="19.75" r="5.25" />
      <circle cx="19.75" cy="19.75" r="5.25" />
    </svg>
  )
}

function PlusIcon({ size = 18, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" {...p}>
      <path d="M9 4.5v9M4.5 9h9" />
    </svg>
  )
}
