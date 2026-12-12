/**
 * Hero — fixed navbar (desktop + mobile menu), hero photo with wordmark, event card, intro, socials, marquee
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode, type SVGProps } from 'react'

/* ---------- Fonts & images ---------- */
const FONT_URL = 'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700&display=swap'
const HERO_PHOTO = 'https://cdn.jiro.build/Golf/HB.webp'
const EVENT_PHOTO = 'https://cdn.jiro.build/Golf/a1.png'

/* ---------- Content ---------- */
const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Shop', href: '#shop' },
  { label: 'Lessons', href: '#levels' },
  { label: 'Journal', href: '#happening' },
  { label: 'Facilities', href: '#programs' },
]
const EVENT = { dates: 'October 24–25', city: 'Napa', title: 'Autumn Classic', image: EVENT_PHOTO, href: '#events' }
const COORDS = '38° 17′ 49″ – 122° 17′ 9″ W'
const EST = 'EST.98'
const INTRO = 'Join weekly tee times, play friendly scrambles, or simply spend more time on the fairway with people who love golf as much as you do.'
const SOCIALS = [
  { label: 'X', href: '#', Icon: XIcon },
  { label: 'Instagram', href: '#', Icon: InstagramIcon },
  { label: 'LinkedIn', href: '#', Icon: LinkedinIcon },
]

const HERO_H = 1045
const MARQUEE_H = 78
const ICON_CIRCLE =
  'transition-[background-color,color,border-color,transform] duration-300 hover:-translate-y-[2px] hover:border-[#F5F0E8] hover:bg-[#F5F0E8] hover:text-[#0E2A1E]'
const LABEL_M = 'text-[17px] font-medium leading-[1.3] tracking-[-0.005em]'
/** If an image link fails, hide the broken-image icon (the tile colour shows instead). */
const hideBroken = (e: { currentTarget: HTMLImageElement }) => (e.currentTarget.style.visibility = 'hidden')

/* ---------- Navbar ---------- */
/** Hides while scrolling down, comes back when scrolling up. */
function useHideOnScroll() {
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    let last = window.scrollY
    const on = () => {
      const y = window.scrollY
      setHidden(y > 240 && y > last)
      last = y
    }
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return hidden
}

/** Fixed bar outside the artboard (transforms break position: fixed), scaled on its own from the top centre. */
function DesktopNav() {
  const s = useDesignScale()
  const hidden = useHideOnScroll()
  return (
    <div
      className="site-header pointer-events-none fixed left-1/2 top-0 z-50 transition-[translate] duration-500 ease-out"
      style={{ width: FRAME_W, transform: `translateX(-50%) scale(${s})`, transformOrigin: 'top center', translate: hidden ? '0 -120%' : '0 0' }}
    >
      <div style={{ width: FIGMA_W, transform: `scale(${FIT})`, transformOrigin: 'top left' }}>
        <nav aria-label="Main" className="pointer-events-auto relative ml-[24px] mt-[16px] flex h-[64px] w-[1392px] items-center justify-between rounded-[14px] bg-[#0E2A1E] pl-[22px] pr-[10px]">
          <Logo />
          <ul className="absolute left-[468.5px] top-[21px] flex gap-[44px]">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <TextLink href={l.href} className={`${LABEL_M} text-[#F5F0E8]`}>{l.label}</TextLink>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-[18px]">
            <TextLink href="#login" underlined className={`${LABEL_M} text-[#F5F0E8]`}>Log In</TextLink>
            <button aria-label="Search" className={`flex h-[44px] w-[44px] items-center justify-center rounded-full border-[1.2px] border-[#F5F0E8]/60 text-[#F5F0E8] ${ICON_CIRCLE}`}>
              <SearchIcon />
            </button>
          </div>
        </nav>
      </div>
    </div>
  )
}

function MobileNav() {
  const [open, setOpen] = useState(false)
  const hidden = useHideOnScroll()
  return (
    <div className={`site-header fixed inset-x-3 top-3 z-50 transition-transform duration-500 ${hidden && !open ? '-translate-y-[130%]' : ''}`}>
      <nav aria-label="Main" className="rounded-[14px] bg-[#0E2A1E] px-4 text-[#F5F0E8] shadow-lg">
        <div className="flex h-14 items-center justify-between">
          <Logo className="!text-[26px]" />
          <div className="flex items-center gap-2">
            <button aria-label="Search" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F0E8]/60">
              <SearchIcon size={18} />
            </button>
            <button
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#D5F15A] text-[#0E2A1E]"
            >
              <span className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-300 ${open ? 'rotate-45' : '-translate-y-[4px]'}`} />
              <span className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-300 ${open ? '-rotate-45' : 'translate-y-[4px]'}`} />
            </button>
          </div>
        </div>
        <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
          <ul className="overflow-hidden">
            {NAV_LINKS.map((l, i) => (
              <li key={l.label} className="border-t border-[#F5F0E8]/15 first:mt-1">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block py-3 text-[22px] font-medium tracking-[-0.02em] transition-all duration-500 ${open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}
                  style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' }}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="flex items-center justify-between border-t border-[#F5F0E8]/15 py-4">
              <a href="#login" className="text-[17px] font-medium underline underline-offset-4">Log In</a>
              <a href="#join" className="rounded-full bg-[#D5F15A] px-5 py-2.5 text-[15px] font-medium text-[#0E2A1E]">Join the Club</a>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  )
}

/* ---------- Hero ---------- */
function HeroDesktop() {
  return (
    <Artboard id="hero" height={HERO_H + MARQUEE_H}>
      <div className="absolute left-0 top-0 h-[1045px] w-[1440px] overflow-hidden bg-[#15412F]">
        <img src={HERO_PHOTO} alt="Golfer finishing a drive on a tree-lined fairway" style={at(0, 0, 1440, 1045)} className="object-cover" />
        <div style={at(0, 0, 1440, 1045)} className="bg-[linear-gradient(90deg,rgba(9,28,20,0.55)_0%,rgba(9,28,20,0)_38%)]" />
        <div style={at(0, 0, 1440, 1045)} className="bg-[linear-gradient(180deg,rgba(9,28,20,0)_55%,rgba(9,28,20,0.7)_100%)]" />

        {/* Wordmark */}
        <Reveal style={at(436, 142, 58, 58)} delay={100}>
          <CopyrightIcon size={58} color="#0E2A1E" />
        </Reveal>
        <Reveal
          as="h1"
          delay={200}
          style={{ ...at(506, 82, 894, 261), fontSize: 318, lineHeight: '82%', letterSpacing: '-0.06em' }}
          className="whitespace-nowrap font-bold text-[#0E2A1E]"
        >
          LINKS
        </Reveal>

        {/* Event */}
        <Reveal style={at(40, 120, 222, 264)}>
          <a href={EVENT.href} className="group flex flex-col gap-[12px] text-[#F5F0E8]">
            <span className="flex justify-between text-[12px] font-medium uppercase leading-[1.3]">
              <span>{EVENT.dates}</span>
              <span>{EVENT.city}</span>
            </span>
            <span className="block h-[190px] w-[222px] overflow-hidden rounded-[4px] bg-[#0E2A1E]/40">
              <img src={EVENT.image} onError={hideBroken} alt="Golf ball on the lip of the cup" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
            </span>
            <span className="self-start bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat text-[28px] font-medium leading-[1.2] tracking-[-0.015em] transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
              {EVENT.title}
            </span>
          </a>
        </Reveal>

        {/* Est */}
        <Reveal style={at(1204, 380, 192, 86)} delay={300} className="flex flex-col items-end gap-[8px] text-[#0E2A1E]">
          <span className={`whitespace-nowrap ${LABEL_M}`}>{COORDS}</span>
          <span className="text-[56px] font-bold leading-none tracking-[-0.05em]">{EST}</span>
        </Reveal>

        {/* Intro */}
        <div style={at(40, 836, 560, 154)} className="flex flex-col items-start gap-[30px]">
          <Reveal>
            <Button variant="lime" className={`h-[64px] px-[32px] ${LABEL_M}`}>Join the Club</Button>
          </Reveal>
          <Reveal as="p" delay={120} className="w-[560px] text-[16px] font-medium uppercase leading-[1.28] tracking-[-0.003em] text-[#F5F0E8]">
            {INTRO}
          </Reveal>
        </div>

        {/* Socials */}
        <ul style={at(1348, 841, 48, 164)} className="flex flex-col gap-[10px]">
          {SOCIALS.map(({ label, href, Icon }, i) => (
            <Reveal as="li" key={label} delay={i * 100}>
              <a href={href} aria-label={label} className={`flex h-[48px] w-[48px] items-center justify-center rounded-full border-[1.2px] border-[#F5F0E8]/70 text-[#F5F0E8] ${ICON_CIRCLE}`}>
                <Icon />
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
      <div style={at(0, HERO_H, 1440, MARQUEE_H)}>
        <Marquee />
      </div>
    </Artboard>
  )
}

function HeroMobile() {
  return (
    <section id="hero">
      <div className="relative overflow-hidden bg-[#15412F] px-5 pb-8 pt-[96px] text-[#F5F0E8]">
        <img src={HERO_PHOTO} alt="" className="absolute inset-0 h-full w-full object-cover object-[30%_center]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,28,20,0.05)_30%,rgba(9,28,20,0.75)_100%)]" />
        <div className="relative">
          <Reveal className="flex items-start gap-2 text-[#0E2A1E]">
            <CopyrightIcon size={30} color="#0E2A1E" className="mt-2 shrink-0" />
            <h1 className="text-[27vw] font-bold leading-[0.82] tracking-[-0.06em]">LINKS</h1>
          </Reveal>
          <Reveal delay={150} className="mt-4 flex flex-col items-end text-[#0E2A1E]">
            <span className="text-[13px] font-medium">{COORDS}</span>
            <span className="text-[40px] font-bold leading-none tracking-[-0.05em]">{EST}</span>
          </Reveal>
          <Reveal delay={200} className="mt-[200px] w-[180px]">
            <a href={EVENT.href} className="flex flex-col gap-2">
              <span className="flex justify-between text-[11px] font-medium uppercase">
                <span>{EVENT.dates}</span>
                <span>{EVENT.city}</span>
              </span>
              <span className="block h-[130px] w-full overflow-hidden rounded bg-[#0E2A1E]/40">
                <img src={EVENT.image} onError={hideBroken} alt="Golf ball on the lip of the cup" className="h-full w-full object-cover" />
              </span>
              <span className="text-[22px] font-medium leading-tight tracking-[-0.015em]">{EVENT.title}</span>
            </a>
          </Reveal>
          <Reveal className="mt-8">
            <Button variant="lime" className="h-[56px] px-7 text-[16px] font-medium">Join the Club</Button>
          </Reveal>
          <Reveal as="p" delay={100} className="mt-6 text-[14px] font-medium uppercase leading-[1.35]">
            {INTRO}
          </Reveal>
          <ul className="mt-6 flex gap-3">
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} aria-label={label} className={`flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F0E8]/70 ${ICON_CIRCLE}`}>
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Marquee height={56} size={18} />
    </section>
  )
}

export default function Hero() {
  return (
    <Responsive
      desktop={
        <>
          <DesktopNav />
          <HeroDesktop />
        </>
      }
      mobile={
        <>
          <MobileNav />
          <HeroMobile />
        </>
      }
    />
  )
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

/** Link whose underline grows from the left on hover. `underlined` keeps a resting underline (Figma style). */
function TextLink({ children, href = '#', className = '', underlined = false }: { children: ReactNode; href?: string; className?: string; underlined?: boolean }) {
  const grow =
    'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[length:100%_1px]'
  const rest = 'underline decoration-1 underline-offset-[0.14em] hover:decoration-2'
  return (
    <a href={href} className={`inline-block ${underlined ? rest : grow} ${className}`}>
      {children}
    </a>
  )
}

function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#top" aria-label="Links — home" className={`inline-flex text-[30px] font-bold leading-none tracking-[-0.05em] ${className}`}>
      <span className="text-[#F5F0E8]">Links</span>
      <span className="text-[#D5F15A]">.</span>
    </a>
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
      className="relative flex w-full items-center overflow-hidden bg-[#091C14]"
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

function CopyrightIcon({ size = 22, stroke, color = 'currentColor', ...p }: IconProps & { color?: string }) {
  const sw = stroke ?? size * 0.1167
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" {...p}>
      <circle cx="30" cy="30" r="24" stroke={color} strokeWidth={(sw * 60) / size} />
      <path d="M38.5 24.5a10 10 0 1 0 0 11" stroke={color} strokeWidth={(sw * 60) / size} />
    </svg>
  )
}

function InstagramIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.42" {...p}>
      <rect x="3.33" y="3.33" width="13.33" height="13.33" rx="3.6" />
      <circle cx="10" cy="10" r="3.17" />
      <circle cx="13.9" cy="6.1" r=".9" fill="currentColor" stroke="none" />
    </svg>
  )
}

function LinkedinIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" {...p}>
      <path d="M6.2 8.4V15M6.2 5.2v.1M9.6 15V8.4M9.6 11.2c0-1.6 1.1-2.8 2.5-2.8s2.2 1 2.2 2.6V15" />
    </svg>
  )
}

function SearchIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...p}>
      <circle cx="9.2" cy="9.2" r="5.4" />
      <path d="M13.3 13.3 16.7 16.7" />
    </svg>
  )
}

function XIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" {...p}>
      <path d="M4.2 3.75h3.6l8 12.5h-3.6z" />
      <path d="M15.5 3.75 10.9 9M9.1 11.1l-4.6 5.15" />
    </svg>
  )
}
