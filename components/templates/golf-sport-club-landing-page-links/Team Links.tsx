/**
 * Pros — meet our pros grid with hover bios
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode, type SVGProps } from 'react'

/* ---------- Fonts & images ---------- */
const FONT_URL = 'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700&display=swap'

/* ---------- Content ---------- */
const LABEL = '[ Meet our pros ]'
const HEADING = ['Five pros. One goal:', 'a better round for you.']
const BODY = 'Whether you’re picking up a club for the first time or chasing a lower handicap, there’s always a pro ready to help.'
const BUTTON = { label: 'Book a lesson', href: '#book' }

type Pro = { name: string; meta: string; tag: string; photo: string; bio: string; href: string }
const PROS: Pro[] = [
  { name: 'Marcus Hale', meta: 'Long game & driving · Napa', tag: '01 · Head pro', photo: 'https://cdn.jiro.build/Golf/t1.webp', href: '#book', bio: 'Former college captain who adds yards without wrecking your swing.' },
  { name: 'Sienna Ward', meta: 'Short game & putting · Scottsdale', tag: '02', photo: 'https://cdn.jiro.build/Golf/t2.webp', href: '#book', bio: 'Turns three-putts into tap-ins with simple, repeatable routines.' },
  { name: 'Theo Carvalho', meta: 'Juniors & beginners · Austin', tag: '03', photo: 'https://cdn.jiro.build/Golf/t3.webp', href: '#book', bio: 'Patient first-lesson coach. Most students play nine within a month.' },
  { name: 'Ana Ruiz', meta: 'Course strategy · Charleston', tag: '04', photo: 'https://cdn.jiro.build/Golf/t4.webp', href: '#book', bio: 'Smarter targets and club choice that cut shots without a new swing.' },
  { name: 'Jordan Mensah', meta: 'Swing rebuilds · Monterey', tag: '05', photo: 'https://cdn.jiro.build/Golf/t5.webp', href: '#book', bio: 'Video-led rebuilds for players stuck on a plateau they can’t break.' },
]

/* Grid positions inside the 1344 × 760 grid (Figma). */
const GRID = [
  { left: 0, top: 0, w: 520, h: 760 },
  { left: 536, top: 0, w: 396, h: 372 },
  { left: 948, top: 0, w: 396, h: 372 },
  { left: 536, top: 388, w: 396, h: 372 },
  { left: 948, top: 388, w: 396, h: 372 },
]

const micro = 'text-[12px] font-medium uppercase leading-[1.3]'

/** Photo card with number tag and a glass label; hovering zooms the photo and reveals a short bio. */
function ProCard({ p, featured = false, className = '' }: { p: Pro; featured?: boolean; className?: string }) {
  return (
    <a href={p.href} className={`group relative block overflow-hidden rounded-[22px] bg-[#EDE8DC] ${className}`}>
      <img src={p.photo} alt={`${p.name}, golf pro`} className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
      <span className={`absolute left-[16px] top-[16px] rounded-full px-[10px] py-[5px] ${micro} ${featured ? 'bg-[#D4F05A] text-[#0F2B1E]' : 'bg-[#0F2B1E] text-[#D4F05A]'}`}>{p.tag}</span>
      <div className="absolute inset-x-[16px] bottom-[14px] rounded-[14px] border border-white/[0.22] bg-[#0F2B1E]/60 py-[12px] pl-[16px] pr-[12px] text-[#F5F1E9] backdrop-blur-[11px]">
        <div className="flex items-center gap-[12px]">
          <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
            <span className={`font-medium ${featured ? 'text-[28px] leading-[1.2] tracking-[-0.015em]' : 'text-[20px] leading-[1.25] tracking-[-0.01em]'}`}>{p.name}</span>
            <span className="truncate text-[15px] leading-[1.45] tracking-[-0.003em] opacity-70">{p.meta}</span>
          </div>
          <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[#D4F05A] text-[#0F2B1E]">
            <ArrowIcon size={16} className="group-hover:translate-x-[3px] group-hover:-rotate-45" />
          </span>
        </div>
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
          <p className="overflow-hidden text-[14px] leading-[1.4] opacity-85">
            <span className="block pr-[48px] pt-[8px]">{p.bio}</span>
          </p>
        </div>
      </div>
    </a>
  )
}

function ProsDesktop() {
  return (
    <Artboard id="pros" height={1189} className="bg-[#F5F1E9]">
      <div className="relative h-[1189px] w-[1440px] bg-[#F5F1E9] text-[#0F2B1E]">
        {/* Header (Figma: padding 110/48, row aligned to bottom) */}
        <div style={at(48, 110, 1344, 161)} className="flex items-end justify-between">
          <div className="flex w-[480px] flex-col gap-[20px]">
            <Reveal as="p" className="text-[16px] font-medium uppercase leading-[1.28] tracking-[-0.003em] text-[#2F8E5A]">{LABEL}</Reveal>
            <Reveal as="h2" delay={150} className="text-[50px] font-medium leading-[1.08] tracking-[-0.03em]">
              {HEADING.map((l) => <span key={l} className="block whitespace-nowrap">{l}</span>)}
            </Reveal>
          </div>
          <div className="flex w-[400px] flex-col items-end gap-[22px]">
            <Reveal as="p" delay={200} className="text-right text-[17px] leading-[1.45] tracking-[-0.005em] text-[#6F7D72]">{BODY}</Reveal>
            <Reveal delay={280}>
              <Button variant="pine" href={BUTTON.href} className="h-[64px] px-[32px] text-[17px] font-medium leading-[1.3] tracking-[-0.005em]">{BUTTON.label}</Button>
            </Reveal>
          </div>
        </div>

        {/* Grid */}
        <div style={at(48, 319, 1344, 760)}>
          {PROS.map((p, i) => {
            const g = GRID[i]
            return (
              <Reveal key={p.name} style={at(g.left, g.top, g.w, g.h)} delay={i * 100}>
                <ProCard p={p} featured={i === 0} className="h-full w-full" />
              </Reveal>
            )
          })}
        </div>
      </div>
    </Artboard>
  )
}

function ProsMobile() {
  return (
    <section id="pros" className="bg-[#F5F1E9] px-5 py-16 text-[#0F2B1E]">
      <Reveal as="p" className="text-[14px] font-medium uppercase text-[#2F8E5A]">{LABEL}</Reveal>
      <Reveal as="h2" delay={120} className="mt-4 text-[36px] font-medium leading-[1.08] tracking-[-0.03em]">{HEADING.join(' ')}</Reveal>
      <Reveal as="p" delay={180} className="mt-5 text-[17px] leading-[1.45] text-[#6F7D72]">{BODY}</Reveal>
      <Reveal className="mt-6">
        <Button variant="pine" href={BUTTON.href} className="h-[56px] px-7 text-[16px] font-medium">{BUTTON.label}</Button>
      </Reveal>
      <div className="mt-10 flex flex-col gap-4">
        {PROS.map((p, i) => (
          <Reveal key={p.name} delay={i * 80}>
            <ProCard p={p} featured={i === 0} className={`w-full ${i === 0 ? 'aspect-[4/5]' : 'aspect-[396/372]'}`} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default function Pros() {
  return <Responsive desktop={<ProsDesktop />} mobile={<ProsMobile />} />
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
  return <div className="font-['Archivo',sans-serif] text-[#0F2B1E] antialiased">{useIsDesktop() ? desktop : mobile}</div>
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
  lime: { base: 'bg-[#D4F05A] text-[#0F2B1E]', sweep: 'bg-[#0F2B1E]', hover: 'text-[#D4F05A]' },
  cream: { base: 'bg-[#F5F1E9] text-[#0F2B1E]', sweep: 'bg-[#0F2B1E]', hover: 'text-[#F5F1E9]' },
  pine: { base: 'bg-[#0F2B1E] text-[#F5F1E9]', sweep: 'bg-[#D4F05A]', hover: 'text-[#0F2B1E]' },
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

function ArrowIcon({ size = 18, className = '', ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`} {...p}>
      <path d="M3.5 9h11M10 4.5 14.5 9 10 13.5" />
    </svg>
  )
}
