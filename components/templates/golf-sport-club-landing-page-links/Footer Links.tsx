/**
 * Footer — links, clubhouse address, giant wordmark, pills
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useEffect, useRef, useState, type CSSProperties, type ElementType, type MouseEvent, type ReactNode, type SVGProps } from 'react'

/* ---------- Fonts & images ---------- */
const FONT_URL = 'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700&display=swap'

/* ---------- Content ---------- */
const NAV = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Lessons', href: '#levels' },
  { label: 'Contact', href: '#contact' },
]
const SOCIAL = [
  { label: 'LinkedIn', href: '#' },
  { label: 'Facebook', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'Pinterest', href: '#' },
]
const WEATHER = 'Sat 24 Oct \\ 07:30 \\ 18°C'
const CLUBHOUSE = { title: 'Clubhouse', lines: ['1200 Silverado Trail, Napa', 'CA 94558, United States', '+1 (707) 555 0198'] }
const COPYRIGHT = '© Copyright 2026 Links. All rights reserved.'
const YEAR = '2026'
const PILLS = ['Clubhouse', 'Articles', 'Lessons', 'Philosophy', 'Events', 'Course']

const name = 'text-[20px] font-medium leading-[1.25] tracking-[-0.01em]'
const small = 'text-[15px] leading-[1.45] tracking-[-0.003em]'

const toTop = (e: MouseEvent) => {
  e.preventDefault()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function FooterDesktop() {
  return (
    <Artboard id="contact" height={730} className="bg-[#091C14]">
      <footer className="relative h-[730px] w-[1440px] bg-[linear-gradient(180deg,#091C14_0%,#14402F_100%)] text-[#F4F0E8]">
        <ul style={at(48, 60, 76)} className="flex flex-col gap-[26px]">
          {NAV.map((l, i) => (
            <Reveal as="li" key={l.label} delay={i * 70}>
              <TextLink href={l.href} className={`${name} whitespace-nowrap hover:text-[#D5F15A]`}>{l.label}</TextLink>
            </Reveal>
          ))}
        </ul>
        <ul style={at(1292, 60, 100)} className="flex flex-col items-end gap-[26px]">
          {SOCIAL.map((l, i) => (
            <Reveal as="li" key={l.label} delay={i * 70}>
              <TextLink href={l.href} className={`${name} hover:text-[#D5F15A]`}>{l.label}</TextLink>
            </Reveal>
          ))}
        </ul>
        <Reveal style={at(570, 60, 300)} delay={120} className="flex flex-col items-center text-center">
          <span className="text-[12px] font-medium uppercase leading-[1.3]">{WEATHER}</span>
          <span className="h-[84px]" />
          <span className="text-[17px] leading-[1.45] tracking-[-0.005em]">{CLUBHOUSE.title}</span>
          <span className="h-[10px]" />
          <address className={`not-italic opacity-60 ${small}`}>
            {CLUBHOUSE.lines.map((l) => <span key={l} className="block">{l}</span>)}
          </address>
        </Reveal>

        <div style={at(48, 300, 1344, 1)} className="bg-[#F4F0E8]/20" />
        <p style={at(48, 328)} className={`whitespace-nowrap opacity-75 ${small}`}>{COPYRIGHT}</p>
        <a href="#top" onClick={toTop} style={at(1292, 328, 100)} className={`group text-right opacity-75 transition-opacity hover:opacity-100 ${small}`}>
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">Back to top</span>
        </a>

        <Reveal style={at(50, 400, 62, 62)}>
          <CopyrightIcon size={62} color="#F4F0E8" />
        </Reveal>
        <Reveal
          as="p"
          delay={150}
          style={{ ...at(136, 362, 1060, 290), fontSize: 362, lineHeight: '80%', letterSpacing: '-0.06em' }}
          className="whitespace-nowrap font-bold"
          aria-hidden
        >
          LINKS
        </Reveal>
        <span style={at(66, 644, 25, 46)} className={`flex items-center justify-center opacity-80 ${name}`}>
          <span className="-rotate-90 whitespace-nowrap">{YEAR}</span>
        </span>

        <ul style={at(1283, 400, 109, 274)} className="flex flex-col items-end gap-[14px]">
          {PILLS.map((p, i) => (
            <Reveal as="li" key={p} delay={i * 70}>
              <a href={`#${p.toLowerCase()}`}><Chip tone="light">{p}</Chip></a>
            </Reveal>
          ))}
        </ul>
      </footer>
    </Artboard>
  )
}

function FooterMobile() {
  return (
    <footer id="contact" className="bg-[linear-gradient(180deg,#091C14_0%,#14402F_100%)] px-5 pb-10 pt-14 text-[#F4F0E8]">
      <p className="text-center text-[12px] font-medium uppercase">{WEATHER}</p>
      <div className="mt-10 grid grid-cols-2 gap-6">
        <ul className="flex flex-col gap-4">
          {NAV.map((l) => <li key={l.label}><a href={l.href} className={name}>{l.label}</a></li>)}
        </ul>
        <ul className="flex flex-col items-end gap-4">
          {SOCIAL.map((l) => <li key={l.label}><a href={l.href} className={name}>{l.label}</a></li>)}
        </ul>
      </div>
      <div className="mt-10 text-center">
        <p className="text-[17px]">{CLUBHOUSE.title}</p>
        <address className={`mt-2 not-italic opacity-60 ${small}`}>
          {CLUBHOUSE.lines.map((l) => <span key={l} className="block">{l}</span>)}
        </address>
      </div>
      <ul className="mt-10 flex flex-wrap justify-center gap-2">
        {PILLS.map((p) => <li key={p}><a href={`#${p.toLowerCase()}`}><Chip tone="light">{p}</Chip></a></li>)}
      </ul>
      <Reveal className="mt-10 flex items-start gap-2">
        <CopyrightIcon size={28} color="#F4F0E8" className="mt-2 shrink-0" />
        <p className="text-[26vw] font-bold leading-[0.8] tracking-[-0.06em]" aria-hidden>LINKS</p>
      </Reveal>
      <div className="mt-6 h-px bg-[#F4F0E8]/20" />
      <div className={`mt-4 flex items-center justify-between opacity-75 ${small} !text-[13px]`}>
        <span>{COPYRIGHT}</span>
        <a href="#top" onClick={toTop}>Back to top</a>
      </div>
    </footer>
  )
}

export default function Footer() {
  return <Responsive desktop={<FooterDesktop />} mobile={<FooterMobile />} />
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
  return <div className="font-['Archivo',sans-serif] text-[#0F2B1F] antialiased">{useIsDesktop() ? desktop : mobile}</div>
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

/** Outline pill with a micro uppercase label (Figma "Chip/Outline"). */
function Chip({ children, tone = 'dark', className = '' }: { children: ReactNode; tone?: 'dark' | 'light'; className?: string }) {
  const c =
    tone === 'dark'
      ? 'border-[#0F2B1F] text-[#0F2B1F] hover:bg-[#0F2B1F] hover:text-[#F4F0E8]'
      : 'border-[#F4F0E8]/55 text-[#F4F0E8] hover:bg-[#F4F0E8] hover:text-[#0F2B1F]'
  return (
    <span className={`inline-flex h-[34px] items-center whitespace-nowrap rounded-full border px-[14px] text-[12px] font-medium uppercase leading-[1.3] transition-colors duration-300 ${c} ${className}`}>
      {children}
    </span>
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
