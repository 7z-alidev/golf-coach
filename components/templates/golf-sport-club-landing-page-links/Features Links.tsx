/**
 * Programs — program list (hover/click), stats, CTA, event card, marquee
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode, type SVGProps } from 'react'

/* ---------- Fonts & images ---------- */
const FONT_URL = 'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700&display=swap'
const BG_PHOTO = 'https://cdn.jiro.build/Golf/s1.webp'
const SCRAMBLE_PHOTO = 'https://cdn.jiro.build/Golf/a2.webp'

/* ---------- Content ---------- */
const TOP_LEFT = 'Meet golfers, book tee times, lower your handicap'
const TOP_RIGHT = 'And be part of a golf community that keeps you on the course.'
const LABEL = '[ Golf is a journey ]'

type Program = { title: string; count: number; tags: string[][]; description: string }
const PROGRAMS: Program[] = [
  {
    title: 'Social Nines',
    count: 21,
    tags: [['Nine holes', 'After work'], ['All handicaps', 'Rotating partners', 'Clubhouse drinks']],
    description: 'Quick nine-hole rounds after work, with new playing partners every single week.',
  },
  {
    title: 'Match Play Leagues',
    count: 16,
    tags: [['Short game', 'Course strategy'], ['Putting', 'Driving range', 'Pre-round warm-up']],
    description: 'Go head-to-head with golfers at your handicap and climb the club ladder.',
  },
  {
    title: 'Group Clinics',
    count: 32,
    tags: [['Full swing', 'Bunker play'], ['Chipping', 'Video analysis', 'Small groups']],
    description: 'Small-group sessions with our pros that fix one part of your game at a time.',
  },
  {
    title: 'Club Tournaments',
    count: 12,
    tags: [['Stroke play', 'Stableford'], ['Team cups', 'Net & gross', 'Season finals']],
    description: 'Monthly medals, team cups and a season final with prizes for every flight.',
  },
]
const DEFAULT_ACTIVE = 1

const STATS = [
  { value: '600+', label: 'Members' },
  { value: '140+', label: 'Rounds a week' },
  { value: '27', label: 'Holes' },
]
const CTA_BODY = 'Whether you’re picking up a club for the first time or chasing your next personal best, there’s always someone ready for a round.'
const EVENT = {
  meta: 'Saturday · 07:30 AM',
  title: 'Saturday Social Scramble',
  description: 'Casual four-ball, rotating partners, all handicaps welcome.',
  tag: 'Events',
  image: SCRAMBLE_PHOTO,
}

const upper = 'text-[16px] font-medium uppercase leading-[1.28] tracking-[-0.003em]'
const pad2 = (n: number) => String(n).padStart(2, '0')

/** Hover selects an item after a short delay so moving layout can't flicker the selection. */
function useActive(initial: number) {
  const [active, setActive] = useState(initial)
  const timer = useRef<number>()
  const lock = useRef(0)
  const hover = (i: number) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      if (Date.now() < lock.current) return
      setActive((a) => {
        if (a !== i) lock.current = Date.now() + 700
        return i
      })
    }, 140)
  }
  const cancel = () => window.clearTimeout(timer.current)
  return { active, setActive, hover, cancel }
}

function EventCard({ compact = false }: { compact?: boolean }) {
  const [added, setAdded] = useState(false)
  return (
    <div
      className={`flex rounded-[16px] border border-[#F5F0E8]/25 bg-[#F5F0E8]/[0.12] text-[#F5F0E8] backdrop-blur-[12px] ${
        compact ? 'flex-col gap-4 p-3' : 'h-[226px] w-[680px] gap-[24px] p-[12px]'
      }`}
    >
      <div className={`overflow-hidden rounded-[10px] ${compact ? 'order-2 h-[200px] w-full' : 'h-[202px] w-[240px] shrink-0'}`}>
        <img src={EVENT.image} alt="Tree-lined fairway at dawn" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
      </div>
      <div className={`flex flex-1 flex-col justify-between ${compact ? 'gap-5 px-1 pt-1' : 'pr-[4px] pt-[10px]'}`}>
        <div className="flex flex-col gap-[10px]">
          <span className="text-[15px] leading-[1.45] tracking-[-0.003em] opacity-70">{EVENT.meta}</span>
          <span className={`font-medium leading-[1.2] tracking-[-0.015em] ${compact ? 'text-[24px]' : 'text-[28px]'}`}>{EVENT.title}</span>
          <span className="text-[15px] leading-[1.45] tracking-[-0.003em] opacity-70">{EVENT.description}</span>
        </div>
        <div className="flex h-[40px] items-center justify-between">
          <Chip tone="light">{EVENT.tag}</Chip>
          <button
            onClick={() => setAdded((a) => !a)}
            aria-label={added ? 'Remove from my calendar' : 'Add to my calendar'}
            aria-pressed={added}
            className={`flex h-[40px] w-[40px] items-center justify-center rounded-full text-[#0E2A1E] transition-all duration-300 hover:scale-110 active:scale-95 ${added ? 'bg-[#F5F0E8]' : 'bg-[#D5F15A]'}`}
          >
            <Swap key={String(added)} from="translateY(60%)">{added ? <CheckIcon /> : <PlusIcon />}</Swap>
          </button>
        </div>
      </div>
    </div>
  )
}

/* Item heights follow the Figma frame exactly: a collapsed item is 114px (81 title + 33 gap),
   the open item is 290px (tags, description and divider underneath). */
const ITEM_H = 114
const OPEN_H = 290

function ProgramsDesktop() {
  const { active, setActive, hover, cancel } = useActive(DEFAULT_ACTIVE)
  return (
    <Artboard id="programs" height={1604 + 78} className="bg-[#0E2A1E]">
      <div className="absolute left-0 top-0 h-[1604px] w-[1440px] overflow-hidden bg-[#0E2A1E] text-[#F5F0E8]">
        <img src={BG_PHOTO} alt="" style={at(-40, 640, 1520, 1013)} className="object-cover" />
        <div style={at(0, 0, 1440, 1604)} className="bg-[linear-gradient(180deg,#0F2A1F_40%,rgba(15,42,31,0.35)_58%,rgba(15,42,31,0.05)_75%,rgba(9,28,20,0.8)_100%)]" />
        <div style={at(0, 0, 1440, 1604)} className="bg-[#0E2A1E]/[0.18]" />

        <div style={at(56, 56, 1328, 40)} className={`flex justify-between ${upper}`}>
          <Reveal as="p" className="w-[270px]">{TOP_LEFT}</Reveal>
          <Reveal as="p" delay={120} className="w-[293px] text-right">{TOP_RIGHT}</Reveal>
        </div>
        <div style={at(56, 140, 1328, 1)} className="bg-[#F5F0E8]/20" />

        <Reveal as="p" style={at(56, 272)} className={`whitespace-nowrap ${upper}`}>{LABEL}</Reveal>
        <div style={at(56, 384, 120, 54)} className="overflow-hidden text-[50px] font-medium leading-[1.08] tracking-[-0.03em] text-[#D5F15A]">
          <Swap key={active} from="translateY(60%)" className="block">{pad2(active + 1)}</Swap>
        </div>

        {/* Program list */}
        <ul style={at(384, 236, 1000)} onMouseLeave={cancel}>
          {PROGRAMS.map((p, i) => {
            const open = i === active
            return (
              <li
                key={p.title}
                className="relative overflow-hidden transition-[height] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ height: open ? OPEN_H : ITEM_H }}
                onMouseEnter={() => hover(i)}
              >
                <button
                  onClick={() => setActive(i)}
                  aria-expanded={open}
                  className="group flex items-start gap-[14px] text-left"
                >
                  <span
                    className={`whitespace-nowrap text-[74px] font-medium leading-[1.1] tracking-[-0.03em] transition-opacity duration-500 ${
                      open ? 'opacity-100' : 'opacity-[0.28] group-hover:opacity-50'
                    }`}
                  >
                    {p.title}
                  </span>
                  <span className={`text-[17px] font-medium leading-[1.3] transition-colors duration-500 ${open ? 'text-[#D5F15A]' : 'text-[#F5F0E8]/35'}`}>{p.count}</span>
                </button>
                <div className={`transition-opacity duration-500 ${open ? 'opacity-100 delay-200' : 'opacity-0'}`} aria-hidden={!open}>
                  <div style={at(0, 81 + 65)} className="flex flex-col gap-[8px]">
                    {p.tags.map((row, r) => (
                      <div key={r} className="flex gap-[8px]">
                        {row.map((t) => (
                          <Chip key={t} tone="light">{t}</Chip>
                        ))}
                      </div>
                    ))}
                  </div>
                  <p style={at(700, 81 + 67, 300)} className="text-right text-[17px] leading-[1.45] tracking-[-0.005em] opacity-80">
                    {p.description}
                  </p>
                  <div style={at(0, 81 + 185, 1000, 1)} className="bg-[#F5F0E8]/20" />
                </div>
              </li>
            )
          })}
        </ul>

        {/* Stats */}
        <div style={at(56, 960, 328)} className="flex flex-col gap-[44px]">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 110} className="flex items-baseline gap-[10px] whitespace-nowrap text-[36px] leading-[1.2] tracking-[-0.02em]">
              <span className="font-medium">{s.value}</span>
              <span className="font-normal">{s.label}</span>
            </Reveal>
          ))}
        </div>

        {/* CTA */}
        <div style={at(56, 1332, 420)} className="flex flex-col items-start gap-[30px]">
          <Reveal>
            <Button variant="cream" className="h-[71px] px-[32px] text-[22px] leading-[1.3] tracking-[-0.01em]">Join the Club</Button>
          </Reveal>
          <Reveal as="p" delay={120} className="text-[22px] leading-[1.3] tracking-[-0.01em]">{CTA_BODY}</Reveal>
        </div>

        <Reveal style={at(704, 1320, 680, 226)} delay={150}>
          <EventCard />
        </Reveal>
      </div>
      <div style={at(0, 1604, 1440, 78)}>
        <Marquee reverse />
      </div>
    </Artboard>
  )
}

function ProgramsMobile() {
  const [active, setActive] = useState(DEFAULT_ACTIVE)
  return (
    <section id="programs" className="bg-[#0E2A1E] text-[#F5F0E8]">
      <div className="px-5 pb-10 pt-14">
        <Reveal as="p" className="text-[14px] font-medium uppercase leading-[1.3]">{TOP_LEFT}</Reveal>
        <Reveal as="p" delay={100} className="mt-2 text-[14px] font-medium uppercase leading-[1.3] opacity-70">{TOP_RIGHT}</Reveal>
        <div className="my-8 h-px bg-[#F5F0E8]/20" />
        <div className="flex items-baseline justify-between">
          <p className="text-[14px] font-medium uppercase">{LABEL}</p>
          <Swap key={active} from="translateY(60%)" className="text-[36px] font-medium text-[#D5F15A]">{pad2(active + 1)}</Swap>
        </div>
        <ul className="mt-4">
          {PROGRAMS.map((p, i) => {
            const open = i === active
            return (
              <li key={p.title} className="border-b border-[#F5F0E8]/20">
                <button onClick={() => setActive(i)} aria-expanded={open} className="flex w-full items-start gap-2 py-4 text-left">
                  <span className={`text-[34px] font-medium leading-[1.1] tracking-[-0.03em] transition-opacity duration-500 ${open ? '' : 'opacity-30'}`}>{p.title}</span>
                  <span className={`text-[14px] ${open ? 'text-[#D5F15A]' : 'opacity-40'}`}>{p.count}</span>
                </button>
                <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="text-[16px] leading-[1.45] opacity-80">{p.description}</p>
                    <div className="mb-5 mt-4 flex flex-wrap gap-2">
                      {p.tags.flat().map((t) => (
                        <Chip key={t} tone="light">{t}</Chip>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
        <div className="mt-10 flex flex-col gap-4">
          {STATS.map((s) => (
            <Reveal key={s.label} className="flex items-baseline gap-2 text-[28px] tracking-[-0.02em]">
              <span className="font-medium">{s.value}</span>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="relative px-5 pb-10 pt-[260px]">
        <img src={BG_PHOTO} alt="" className="absolute inset-0 h-full w-full object-cover object-[40%_30%]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#0F2A1F_0%,rgba(15,42,31,0.1)_35%,rgba(9,28,20,0.85)_100%)]" />
        <div className="relative">
          <Reveal>
            <Button variant="cream" className="h-[60px] px-7 text-[18px]">Join the Club</Button>
          </Reveal>
          <Reveal as="p" delay={100} className="mt-6 text-[19px] leading-[1.35]">{CTA_BODY}</Reveal>
          <Reveal className="mt-8">
            <EventCard compact />
          </Reveal>
        </div>
      </div>
      <Marquee height={56} size={18} reverse />
    </section>
  )
}

export default function Programs() {
  return <Responsive desktop={<ProgramsDesktop />} mobile={<ProgramsMobile />} />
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
  return <div className="font-['Archivo',sans-serif] text-[#0E2A1E] antialiased">{useIsDesktop() ? desktop : mobile}</div>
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
  lime: { base: 'bg-[#D5F15A] text-[#0E2A1E]', sweep: 'bg-[#0E2A1E]', hover: 'text-[#D5F15A]' },
  cream: { base: 'bg-[#F5F0E8] text-[#0E2A1E]', sweep: 'bg-[#0E2A1E]', hover: 'text-[#F5F0E8]' },
  pine: { base: 'bg-[#0E2A1E] text-[#F5F0E8]', sweep: 'bg-[#D5F15A]', hover: 'text-[#0E2A1E]' },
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

/** Outline pill with a micro uppercase label (Figma "Chip/Outline"). */
function Chip({ children, tone = 'dark', className = '' }: { children: ReactNode; tone?: 'dark' | 'light'; className?: string }) {
  const c =
    tone === 'dark'
      ? 'border-[#0E2A1E] text-[#0E2A1E] hover:bg-[#0E2A1E] hover:text-[#F5F0E8]'
      : 'border-[#F5F0E8]/55 text-[#F5F0E8] hover:bg-[#F5F0E8] hover:text-[#0E2A1E]'
  return (
    <span className={`inline-flex h-[34px] items-center whitespace-nowrap rounded-full border px-[14px] text-[12px] font-medium uppercase leading-[1.3] transition-colors duration-300 ${c} ${className}`}>
      {children}
    </span>
  )
}

const MARQUEE_ITEMS = ['Swing. Find your game.', 'Play more. Meet more.', 'Never tee off alone again.', 'Where every round starts.']

/** Dark ticker strip. Content is repeated `copies` times and slid by one copy (Web Animations API); pauses on hover. */
function Marquee({ height = 78, size = 26, reverse = false, offset = 43, copies = 2, duration = 38000 }: { height?: number; size?: number; reverse?: boolean; offset?: number; copies?: number; duration?: number }) {
  const track = useRef<HTMLDivElement>(null)
  const anim = useRef<Animation>()
  useEffect(() => {
    if (!track.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    anim.current = track.current.animate([{ transform: 'translateX(0)' }, { transform: `translateX(-${100 / copies}%)` }], {
      duration,
      iterations: Infinity,
      direction: reverse ? 'reverse' : 'normal',
    })
    return () => anim.current?.cancel()
  }, [copies, duration, reverse])
  const icon = Math.round(size * 0.846)
  const gap = Math.round(size * 1.31)
  const set = (k: number) => (
    <div key={k} className="flex shrink-0 items-center" style={{ gap, paddingRight: gap }}>
      {MARQUEE_ITEMS.map((t) => (
        <Fragment key={t}>
          <span className="whitespace-nowrap font-bold uppercase leading-[1.2] tracking-[-0.01em] text-[#F5F0E8]" style={{ fontSize: size }}>
            {t}
          </span>
          <CopyrightIcon size={icon} color="#D5F15A" className="shrink-0" />
        </Fragment>
      ))}
    </div>
  )
  return (
    <div
      className="relative flex w-full items-center overflow-hidden bg-[#091D15]"
      style={{ height }}
      aria-label={MARQUEE_ITEMS.join(' ')}
      onMouseEnter={() => anim.current?.pause()}
      onMouseLeave={() => anim.current?.play()}
    >
      <div ref={track} className="flex w-max" style={{ marginLeft: -offset * (size / 26) }} aria-hidden>
        {Array.from({ length: copies }, (_, k) => set(k))}
      </div>
    </div>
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

function CopyrightIcon({ size = 22, stroke, color = 'currentColor', ...p }: IconProps & { color?: string }) {
  const sw = stroke ?? size * 0.1167
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" {...p}>
      <circle cx="30" cy="30" r="24" stroke={color} strokeWidth={(sw * 60) / size} />
      <path d="M38.5 24.5a10 10 0 1 0 0 11" stroke={color} strokeWidth={(sw * 60) / size} />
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
