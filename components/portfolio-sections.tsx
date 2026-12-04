'use client'

import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  LazyMotion,
  animate,
  domAnimation,
  m,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from 'motion/react'
import { ArrowLeftIcon, ArrowUpRightIcon, AwardIcon, Code2Icon, LinkIcon, MailIcon } from 'lucide-react'
import { PROJECTS, type Project } from '@/data/projects'

const EASE = [0.16, 1, 0.3, 1] as const

function PencilCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointsRef = useRef<Array<{ x: number; y: number; t: number }>>([])
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth * window.devicePixelRatio
      canvas.height = window.innerHeight * window.devicePixelRatio
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const onPointerMove = (e: PointerEvent) => {
      // Only draw when pointer is below the hero section (or anywhere inside PortfolioSections)
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
        pointsRef.current.push({ x: e.clientX, y: e.clientY, t: performance.now() })
      }
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const draw = () => {
      const now = performance.now()
      pointsRef.current = pointsRef.current.filter(p => now - p.t < 900)
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const pts = pointsRef.current
      if (pts.length > 1) {
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        for (let i = 1; i < pts.length; i++) {
          const age = (now - pts[i].t) / 900
          ctx.strokeStyle = `rgba(255, 72, 41, ${Math.max(0, 1 - age) * 0.85})`
          ctx.lineWidth = 2.4
          ctx.beginPath()
          ctx.moveTo(pts[i - 1].x, pts[i - 1].y)
          ctx.lineTo(pts[i].x, pts[i].y)
          ctx.stroke()
        }
      }
      rafRef.current = requestAnimationFrame(draw)
    }
    rafRef.current = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className='pointer-events-none fixed inset-0 z-50 h-screen w-screen'
    />
  )
}

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduceMotion = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduceMotion) {
      setValue(target)
      return
    }
    const controls = animate(0, target, {
      duration: 1.4,
      ease: EASE,
      onUpdate: latest => setValue(Math.round(latest))
    })
    return () => controls.stop()
  }, [inView, target, reduceMotion])

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  )
}

const SKILL_GROUPS = [
  { label: 'Languages', items: ['Python', 'SQL'] },
  { label: 'AI & ML', items: ['ML', 'DL', 'Transformers', 'LLMs', 'GenAI', 'LoRA', 'RAG'] },
  { label: 'Frameworks & DBs', items: ['FastAPI', 'Flask', 'WhisperX', 'ChromaDB', 'Hugging Face', 'Supabase', 'Firebase'] },
  { label: 'DevOps & Backend', items: ['Docker', 'Git', 'GitHub', 'REST APIs'] }
]

const ACHIEVEMENTS = [
  {
    title: '7th Rank out of 1,537 Teams — CodeNexus India 2026 (National Finalist)',
    detail:
      'Team InCode built BrandGuard AI, a pre-publication compliance & brand governance engine using Next.js, FastAPI, Supabase & Tesseract OCR.'
  },
  {
    title: 'AWS Academy Cloud Foundations — Official Digital Badge',
    detail:
      '20 hours of hands-on AWS Management Console labs across VPC, EC2, EBS, Multi-AZ RDS MySQL, ELB & Auto Scaling Groups.'
  },
  {
    title: '1st Position — SIH Internal Hackathon (VoiceGuard AI)',
    detail: 'Led the AI/ML solution to win 1st place at the Smart India Hackathon internal round.'
  },
  {
    title: 'Google Cloud Arcade Trooper & NPTEL Python for Data Science',
    detail: 'Recognized for hands-on cloud skill badges and data science coursework.'
  }
]

// Distinct colourful card themes matching the editorial palette
const CARD_THEMES = [
  'bg-gradient-to-br from-[#171412] to-[#2a2320] text-[#f6f4f0] border-[#171412]',
  'bg-gradient-to-br from-[#ff4829] to-[#e03518] text-[#f6f4f0] border-[#171412]',
  'bg-gradient-to-br from-[#1e3a8a] to-[#1d4ed8] text-[#f6f4f0] border-[#171412]',
  'bg-gradient-to-br from-[#065f46] to-[#047857] text-[#f6f4f0] border-[#171412]',
  'bg-gradient-to-br from-[#fbf9f5] to-[#efe9df] text-[#171412] border-[#171412]'
]

// Scatter positions for 5 cards (left-top, right-top, left-bottom, right-bottom, center-bottom)
const SCATTER_OFFSETS = [
  { x: -380, y: -160, r: -18 },
  { x: 380, y: -150, r: 16 },
  { x: -420, y: 150, r: -14 },
  { x: 420, y: 160, r: 20 },
  { x: 0, y: 220, r: -8 }
]

function FanCard({
  project,
  index,
  scrollYProgress,
  onSelect
}: {
  project: Project
  index: number
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress']
  onSelect: (p: Project) => void
}) {
  const scatter = SCATTER_OFFSETS[index % SCATTER_OFFSETS.length]
  const isLight = index === 4
  // Wider circular fan arc for 5 cards: -28, -14, 0, +14, +28 deg
  const fanAngle = (index - 2) * 14
  const fanX = (index - 2) * 195
  const fanY = Math.pow(index - 2, 2) * 24 - 10

  // 0 -> 0.32: scatter outward; 0.32 -> 0.68: gather into circular fan; 0.68 -> 1: circular rotation
  const x = useTransform(scrollYProgress, [0, 0.32, 0.68, 1], [0, scatter.x, fanX, fanX - 95])
  const y = useTransform(scrollYProgress, [0, 0.32, 0.68, 1], [0, scatter.y, fanY, fanY + (index - 2) * 18])
  const rotate = useTransform(
    scrollYProgress,
    [0, 0.32, 0.68, 1],
    [(index - 2) * 3, scatter.r, fanAngle, fanAngle - 22]
  )
  const scale = useTransform(scrollYProgress, [0, 0.32, 0.68, 1], [0.92, 0.96, 1, 1])

  return (
    <m.button
      type='button'
      aria-expanded={false}
      onClick={() => onSelect(project)}
      style={{ x, y, rotate, scale, zIndex: 10 + index }}
      whileHover={{ scale: 1.07, y: fanY - 28, rotate: 0, zIndex: 40, transition: { duration: 0.28, ease: EASE } }}
      className={`group will-change-transform absolute flex h-[325px] w-[265px] cursor-pointer flex-col justify-between rounded-2xl border-2 p-5 text-left shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4829] ${CARD_THEMES[index % CARD_THEMES.length]}`}
    >
      <div className='flex items-center justify-between'>
        <span
          className={`font-[family-name:var(--font-ibm-plex-mono)] text-xs font-semibold tracking-[0.2em] ${
            isLight ? 'text-[#ff4829]' : 'text-white/80'
          }`}
        >
          {project.number}
        </span>
        <span
          className={`rounded-full px-2.5 py-0.5 font-[family-name:var(--font-ibm-plex-mono)] text-[10px] font-medium uppercase ${
            isLight ? 'border border-[#171412]/15 bg-[#efe9df] text-[#171412]' : 'bg-white/15 text-white'
          }`}
        >
          Inspect ↗
        </span>
      </div>

      <div className='my-auto space-y-2'>
        {project.subtitle && (
          <p
            className={`font-[family-name:var(--font-ibm-plex-mono)] text-[10px] font-medium tracking-[0.14em] uppercase ${
              isLight ? 'text-[#77716e]' : 'text-white/70'
            }`}
          >
            {project.subtitle}
          </p>
        )}
        <h3 className='font-[family-name:var(--font-inter)] text-lg leading-tight font-black tracking-[-0.02em]'>
          {project.title}
        </h3>
        <p className={`line-clamp-3 text-xs leading-relaxed ${isLight ? 'text-[#77716e]' : 'text-white/80'}`}>
          {project.description}
        </p>
      </div>

      <div
        className={`flex flex-wrap gap-1.5 border-t pt-3 ${
          isLight ? 'border-[#171412]/10' : 'border-white/15'
        }`}
      >
        {project.tech.slice(0, 3).map(tag => (
          <span
            key={tag}
            className={`rounded-full px-2.5 py-0.5 font-[family-name:var(--font-ibm-plex-mono)] text-[10px] ${
              isLight ? 'bg-[#efe9df]/80 text-[#171412]' : 'bg-white/15 text-white'
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
    </m.button>
  )
}

export function PortfolioSections() {
  const reduceMotion = useReducedMotion()
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const aboutCoverRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress: aboutProgress } = useScroll({
    target: aboutCoverRef,
    offset: ['start end', 'end start']
  })
  const smoothAbout = useSpring(aboutProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })
  const aboutSpread = useTransform(smoothAbout, [0.45, 0.85], [0, 1])

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end']
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001
  })

  // Center headline fades in during scatter (0.12 -> 0.35), fades out as fan gathers (0.55 -> 0.72)
  const centerOpacity = useTransform(smoothProgress, [0.08, 0.25, 0.52, 0.68], [0, 1, 1, 0])
  const centerScale = useTransform(smoothProgress, [0.08, 0.25, 0.68], [0.92, 1, 0.95])

  const revealProps = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.75, delay, ease: EASE }
        }

  useEffect(() => {
    if (!activeProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeProject])

  return (
    <LazyMotion features={domAnimation}>
      <div className='relative bg-[#f6f4f0] text-[#171412] font-sans'>
        {!reduceMotion && <PencilCanvas />}
        {/* PROJECTS SECTION — SCROLL-DRIVEN SCATTER -> CENTER HEADLINE -> CIRCULAR FAN */}
        <section
          id='projects'
          aria-labelledby='projects-heading'
          className='mx-auto w-[min(100%-32px,1440px)] sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)] border-t border-[#171412]/12 pt-20 lg:pt-28'
        >
          <m.div
            {...revealProps(0)}
            className='mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'
          >
            <div>
              <p className='mb-3 text-[11px] font-semibold tracking-[0.2em] text-[#ff4829] uppercase'>
                Selected Work · Scroll &amp; Fan
              </p>
              <h2
                id='projects-heading'
                className='font-[family-name:var(--font-inter)] text-4xl font-black tracking-[-0.03em] uppercase sm:text-5xl'
              >
                Projects in Motion
              </h2>
            </div>
            <p className='max-w-sm text-sm leading-relaxed text-[#77716e]'>
              Scroll to scatter and fan through the stack, or click any card to inspect the architecture and links.
            </p>
          </m.div>

          <AnimatePresence mode='wait'>
            {!activeProject ? (
              <m.div
                key='fan-wrapper'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                {/* Desktop Sticky Scroll Track */}
                <div ref={trackRef} className='relative hidden lg:block lg:h-[220vh]'>
                  <div className='sticky top-0 flex h-screen items-center justify-center overflow-hidden'>
                    {/* Center Headline revealed during Scatter */}
                    <m.div
                      style={{ opacity: centerOpacity, scale: centerScale }}
                      className='pointer-events-none z-0 max-w-xl text-center'
                    >
                      <p className='mb-2 font-[family-name:var(--font-ibm-plex-mono)] text-xs font-medium tracking-[0.22em] text-[#ff4829] uppercase'>
                        5 Shipped AI Builds
                      </p>
                      <p className='font-[family-name:var(--font-inter)] text-4xl leading-tight font-black tracking-[-0.03em] text-[#171412]'>
                        From raw models to real AI products.
                      </p>
                    </m.div>

                    {/* Fanned Cards */}
                    {PROJECTS.map((project, index) => (
                      <FanCard
                        key={project.id}
                        project={project}
                        index={index}
                        scrollYProgress={smoothProgress}
                        onSelect={setActiveProject}
                      />
                    ))}
                  </div>
                </div>

                {/* Mobile / Tablet Responsive Grid */}
                <div className='grid grid-cols-1 gap-6 pb-20 sm:grid-cols-2 lg:hidden'>
                  {PROJECTS.map((project, index) => (
                    <m.button
                      key={project.id}
                      type='button'
                      {...revealProps(index * 0.08)}
                      onClick={() => setActiveProject(project)}
                      className='flex flex-col justify-between rounded-2xl border-2 border-[#171412] bg-[#fbf9f5] p-6 text-left shadow-md'
                    >
                      <div className='mb-4 flex items-center justify-between'>
                        <span className='font-[family-name:var(--font-ibm-plex-mono)] text-xs font-semibold tracking-[0.2em] text-[#ff4829]'>
                          {project.number}
                        </span>
                        <span className='text-[11px] font-medium text-[#77716e] uppercase'>Inspect ↗</span>
                      </div>
                      <h3 className='mb-2 font-[family-name:var(--font-inter)] text-xl font-black text-[#171412]'>
                        {project.title}
                      </h3>
                      <p className='mb-4 text-xs leading-relaxed text-[#77716e]'>{project.description}</p>
                      <div className='flex flex-wrap gap-1.5'>
                        {project.tech.slice(0, 3).map(tag => (
                          <span
                            key={tag}
                            className='rounded-full bg-[#efe9df]/80 px-2.5 py-0.5 font-[family-name:var(--font-ibm-plex-mono)] text-[10px] text-[#171412]'
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </m.button>
                  ))}
                </div>
              </m.div>
            ) : (
              <m.div
                key='room'
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: reduceMotion ? 0.2 : 0.4, ease: EASE }}
                className='mb-20 rounded-2xl border-2 border-[#171412] bg-[#fbf9f5] p-8 shadow-xl sm:p-12'
              >
                <div className='mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#171412]/12 pb-6'>
                  <span className='font-[family-name:var(--font-ibm-plex-mono)] text-xs font-medium tracking-[0.2em] text-[#ff4829] uppercase'>
                    Project {activeProject.number}
                    {activeProject.subtitle ? ` · ${activeProject.subtitle}` : ''}
                  </span>

                  <button
                    type='button'
                    onClick={() => setActiveProject(null)}
                    className='inline-flex items-center gap-2 rounded-full border border-[#171412]/35 px-4 py-2 text-xs font-semibold tracking-[0.1em] text-[#171412] uppercase transition-colors hover:bg-[#171412] hover:text-[#f6f4f0] focus-visible:outline-2 focus-visible:outline-[#ff4829]'
                  >
                    <ArrowLeftIcon className='h-3.5 w-3.5' strokeWidth={2} />
                    <span>Back to Fan</span>
                  </button>
                </div>

                <h3 className='mb-4 font-[family-name:var(--font-inter)] text-3xl font-black tracking-[-0.03em] text-[#171412] sm:text-4xl'>
                  {activeProject.title}
                </h3>

                <p className='mb-8 max-w-3xl text-base leading-relaxed text-[#171412]/80'>
                  {activeProject.description}
                </p>

                <div className='mb-8'>
                  <p className='mb-3 text-[11px] font-semibold tracking-[0.18em] text-[#77716e] uppercase'>
                    Tech Stack
                  </p>
                  <ul className='flex flex-wrap gap-2'>
                    {activeProject.tech.map(tag => (
                      <li
                        key={tag}
                        className='rounded-full border border-[#171412]/12 bg-[#efe9df]/70 px-3.5 py-1.5 font-[family-name:var(--font-ibm-plex-mono)] text-xs text-[#171412]'
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                {(activeProject.githubUrl || activeProject.liveUrl) && (
                  <div className='flex flex-wrap gap-4'>
                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target='_blank'
                        rel='noreferrer'
                        className='inline-flex items-center gap-3 rounded-full border border-[#171412]/40 bg-[#171412] px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#f6f4f0] uppercase transition-transform hover:scale-[1.03]'
                      >
                        <span>GitHub</span>
                        <span className='grid h-6 w-6 place-items-center rounded-full bg-[#ff4829] text-[#f6f4f0]'>
                          <ArrowUpRightIcon className='h-3.5 w-3.5' strokeWidth={2} />
                        </span>
                      </a>
                    )}
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target='_blank'
                        rel='noreferrer'
                        className='inline-flex items-center gap-3 rounded-full border border-[#171412]/40 px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#171412] uppercase transition-colors hover:bg-[#171412] hover:text-[#f6f4f0]'
                      >
                        <span>Live Demo</span>
                        <span className='grid h-6 w-6 place-items-center rounded-full bg-[#ff4829] text-[#f6f4f0]'>
                          <ArrowUpRightIcon className='h-3.5 w-3.5' strokeWidth={2} />
                        </span>
                      </a>
                    )}
                  </div>
                )}
              </m.div>
            )}
          </AnimatePresence>
        </section>

        {/* ABOUT ME SECTION — EDITORIAL SCROLL LAYOUT */}
        <section
          id='about'
          aria-labelledby='about-heading'
          className='mx-auto w-[min(100%-32px,1440px)] sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)] border-t border-[#171412]/12 py-20 lg:py-28'
        >
          {/* Centered Giant Display Header with Hemisphere->Scatter Letters & Orbiting Star on ME */}
          <div
            ref={aboutCoverRef}
            className='relative mb-20 flex min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#171412]/12 bg-[#fbf9f5] px-6 py-16 text-center sm:min-h-[420px]'
          >
            {/* Falling Stars Rain */}
            {!reduceMotion && (
              <div aria-hidden className='pointer-events-none absolute inset-0 overflow-hidden'>
                {[10, 22, 35, 48, 60, 74, 86, 93].map((leftPct, i) => (
                  <m.span
                    key={leftPct}
                    className='absolute -top-6 text-sm text-[#ff4829]/55'
                    style={{ left: `${leftPct}%` }}
                    animate={{ y: [0, 460], opacity: [0, 0.9, 0], rotate: [0, 180] }}
                    transition={{
                      duration: 4 + (i % 3) * 1.2,
                      delay: i * 0.55,
                      repeat: Infinity,
                      ease: 'linear'
                    }}
                  >
                    ✦
                  </m.span>
                ))}
              </div>
            )}

            <div className='relative z-10 flex w-full max-w-4xl flex-col items-center'>
              <div className='relative inline-block'>
                {/* Animated Handwritten Name + Curved Arrow */}
                <span className='absolute -top-9 right-0 flex -rotate-6 font-serif text-lg italic text-[#ff4829] sm:-top-11 sm:right-2 sm:text-2xl'>
                  {'Prabhat Tripathi ↙'.split('').map((ch, i) => (
                    <m.span
                      key={i}
                      animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
                      transition={{
                        duration: 2.2,
                        delay: i * 0.06,
                        repeat: Infinity,
                        ease: 'easeInOut'
                      }}
                      className='inline-block whitespace-pre'
                    >
                      {ch}
                    </m.span>
                  ))}
                </span>

                <h2
                  id='about-heading'
                  aria-label='About Me'
                  className='flex items-center justify-center font-[family-name:var(--font-inter)] text-6xl font-black tracking-[-0.04em] text-[#171412] uppercase sm:text-8xl lg:text-9xl'
                >
                  {['A', 'b', 'o', 'u', 't', '\u00A0'].map((char, idx) => {
                    const mid = 3.5
                    const dist = idx - mid
                    const restY = Math.pow(dist, 2) * 2.2
                    const restRotate = dist * 2.5
                    const letterY = useTransform(aboutSpread, [0, 1], [restY, -140 - Math.abs(dist) * 25])
                    const letterX = useTransform(aboutSpread, [0, 1], [0, dist * 38])
                    const letterRotate = useTransform(aboutSpread, [0, 1], [restRotate, dist * 16])
                    const letterOpacity = useTransform(aboutSpread, [0, 0.85], [1, 0])

                    return (
                      <m.span
                        key={idx}
                        style={
                          reduceMotion
                            ? undefined
                            : { y: letterY, x: letterX, rotate: letterRotate, opacity: letterOpacity }
                        }
                        className='inline-block will-change-transform'
                      >
                        {char}
                      </m.span>
                    )
                  })}

                  {/* "ME" wrapped with Orbit Ring + Revolving Star directly around it */}
                  <span className='relative inline-flex items-center'>
                    {['M', 'e'].map((char, idx) => {
                      const fullIdx = idx + 6
                      const mid = 3.5
                      const dist = fullIdx - mid
                      const restY = Math.pow(dist, 2) * 2.2
                      const restRotate = dist * 2.5
                      const letterY = useTransform(aboutSpread, [0, 1], [restY, -140 - Math.abs(dist) * 25])
                      const letterX = useTransform(aboutSpread, [0, 1], [0, dist * 38])
                      const letterRotate = useTransform(aboutSpread, [0, 1], [restRotate, dist * 16])
                      const letterOpacity = useTransform(aboutSpread, [0, 0.85], [1, 0])

                      return (
                        <m.span
                          key={fullIdx}
                          style={
                            reduceMotion
                              ? undefined
                              : { y: letterY, x: letterX, rotate: letterRotate, opacity: letterOpacity }
                          }
                          className='inline-block will-change-transform'
                        >
                          {char}
                        </m.span>
                      )
                    })}

                    <span
                      aria-hidden
                      className='pointer-events-none absolute -inset-x-5 -inset-y-2 -rotate-12 sm:-inset-x-7 sm:-inset-y-3'
                    >
                      <svg viewBox='0 0 220 90' className='h-full w-full overflow-visible text-[#ff4829]/85'>
                        <ellipse
                          cx='110'
                          cy='45'
                          rx='104'
                          ry='38'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth='2.2'
                        />
                      </svg>
                      {!reduceMotion && (
                        <m.div
                          className='absolute inset-0'
                          animate={{ rotate: 360 }}
                          transition={{ duration: 5.5, ease: 'linear', repeat: Infinity }}
                        >
                          <span className='absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 text-lg text-[#ff4829]'>
                            ✦
                          </span>
                        </m.div>
                      )}
                    </span>
                  </span>
                </h2>
              </div>

              <div className='mt-10 flex flex-col items-center gap-4'>
                <span className='rounded-full border border-[#171412] bg-[#f6f4f0] px-5 py-1.5 font-[family-name:var(--font-ibm-plex-mono)] text-xs font-semibold tracking-[0.12em] text-[#171412] uppercase'>
                  AI Developer
                </span>
                <span className='font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.2em] text-[#ff4829] uppercase'>
                  scroll ↓
                </span>
              </div>
            </div>
          </div>

          {/* Hello + Photo with Border & Hover Shake */}
          <div className='mb-20 grid items-center gap-10 lg:grid-cols-12 lg:gap-14'>
            <m.div
              {...revealProps(0.05)}
              whileHover={
                reduceMotion
                  ? undefined
                  : {
                      rotate: [-1.5, 1.5, -1.5, 1.5, 0],
                      scale: 1.02,
                      transition: { duration: 0.45, ease: 'easeInOut' }
                    }
              }
              className='relative cursor-pointer overflow-hidden rounded-2xl border-2 border-[#171412] bg-[#efe9df] p-4 shadow-[8px_8px_0px_#171412] lg:col-span-4'
            >
              <img
                src='/prabhat.png'
                alt='Prabhat Tripathi'
                className='mx-auto h-[340px] w-auto object-contain sm:h-[380px]'
              />
            </m.div>

            <m.div {...revealProps(0.12)} className='space-y-5 lg:col-span-8'>
              <h3 className='flex font-[family-name:var(--font-inter)] text-4xl font-black tracking-[-0.03em] text-[#171412] uppercase sm:text-5xl'>
                {'Hello,'.split('').map((ch, idx) => (
                  <m.span
                    key={idx}
                    initial={reduceMotion ? undefined : { opacity: 0, y: 18, rotate: -6 }}
                    whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, rotate: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: idx * 0.05, ease: EASE }}
                    className='inline-block'
                  >
                    {ch}
                  </m.span>
                ))}
              </h3>
              <p className='text-base leading-relaxed text-[#77716e]'>
                I specialize in Python backend development, AI/ML, and Generative AI—working with tools like FastAPI,
                Flask, and RAG pipelines—with hands-on experience building AI workflows as an intern at Better Study.
                A strong believer in consistency and structured problem-solving, I maintain a daily LeetCode streak
                and love building practical, real-world solutions for hackathons. Beyond coding, I enjoy taking on
                leadership responsibilities as a Student T&amp;P Coordinator and staying active in tech communities
                like IEEE.
              </p>

              {/* Languages */}
              <div className='flex flex-wrap items-center gap-3 pt-2'>
                <span className='font-[family-name:var(--font-ibm-plex-mono)] text-[11px] font-semibold tracking-[0.16em] text-[#77716e] uppercase'>
                  Languages:
                </span>
                {['English', 'Hindi'].map(lang => (
                  <span
                    key={lang}
                    className='rounded-full border border-[#171412]/20 bg-[#fbf9f5] px-3.5 py-1 font-[family-name:var(--font-ibm-plex-mono)] text-xs font-medium text-[#171412]'
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </m.div>
          </div>

          {/* Education & Experience */}
          <div className='mb-16 grid gap-6 lg:grid-cols-2'>
            <m.div
              {...revealProps(0.08)}
              className='rounded-2xl border border-[#171412]/15 bg-[#fbf9f5] p-6 sm:p-8'
            >
              <p className='mb-2 font-[family-name:var(--font-ibm-plex-mono)] text-[11px] font-semibold tracking-[0.18em] text-[#ff4829] uppercase'>
                Education
              </p>
              <h3 className='font-[family-name:var(--font-inter)] text-xl font-black text-[#171412]'>
                B.Tech CSE (AI/ML) — Career Point University, Kota
              </h3>
              <p className='mt-2 font-[family-name:var(--font-ibm-plex-mono)] text-xs text-[#77716e]'>
                5th Semester · CGPA: 8.98
              </p>
              <ul className='mt-4 space-y-1.5 text-sm text-[#171412]/80'>
                <li>• Student T&amp;P Coordinator (Placement Cell, Career Point University)</li>
                <li>• IEEE Student Member</li>
              </ul>
            </m.div>

            <m.div
              {...revealProps(0.14)}
              className='rounded-2xl border border-[#171412]/15 bg-[#fbf9f5] p-6 sm:p-8'
            >
              <p className='mb-2 font-[family-name:var(--font-ibm-plex-mono)] text-[11px] font-semibold tracking-[0.18em] text-[#ff4829] uppercase'>
                Experience · Jun–Jul 2026
              </p>
              <h3 className='font-[family-name:var(--font-inter)] text-xl font-black text-[#171412]'>
                AI Developer Intern — Career Point Edutech (Better Study)
              </h3>
              <p className='mt-3 text-sm leading-relaxed text-[#77716e]'>
                Built an end-to-end lead call sentiment analysis pipeline using WhisperX, speaker diarization,
                and a brochure-based RAG chatbot.
              </p>
            </m.div>
          </div>

          {/* Achievements */}
          <div className='mb-16'>
            <m.p
              {...revealProps(0.1)}
              className='mb-6 font-[family-name:var(--font-ibm-plex-mono)] text-xs font-semibold tracking-[0.2em] text-[#ff4829] uppercase'
            >
              Achievements &amp; Certifications
            </m.p>
            <div className='grid gap-4 md:grid-cols-2'>
              {ACHIEVEMENTS.map((item, idx) => (
                <m.div
                  key={item.title}
                  {...revealProps(0.12 + idx * 0.06)}
                  className='flex items-start gap-3.5 rounded-xl border border-[#171412]/12 bg-[#fbf9f5] p-5 transition-colors hover:border-[#171412]/30'
                >
                  <AwardIcon className='mt-0.5 h-5 w-5 shrink-0 text-[#ff4829]' strokeWidth={2} />
                  <div>
                    <h4 className='font-[family-name:var(--font-inter)] text-sm font-black text-[#171412]'>
                      {item.title}
                    </h4>
                    <p className='mt-1 text-xs leading-relaxed text-[#77716e]'>{item.detail}</p>
                  </div>
                </m.div>
              ))}
            </div>
          </div>

          {/* Skills — Smooth Infinite Scrolling Marquee + Grid */}
          <div>
            <m.p
              {...revealProps(0.1)}
              className='mb-6 font-[family-name:var(--font-ibm-plex-mono)] text-xs font-semibold tracking-[0.2em] text-[#ff4829] uppercase'
            >
              Technical Skills
            </m.p>

            {/* Smooth Horizontal Marquee */}
            <div className='mb-8 overflow-hidden rounded-xl border border-[#171412]/12 bg-[#171412] py-3 text-[#f6f4f0]'>
              <m.div
                className='flex w-max gap-8 whitespace-nowrap font-[family-name:var(--font-ibm-plex-mono)] text-xs tracking-[0.14em] uppercase'
                animate={reduceMotion ? undefined : { x: ['0%', '-50%'] }}
                transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
              >
                {[...SKILL_GROUPS, ...SKILL_GROUPS].map((group, i) => (
                  <span key={`${group.label}-${i}`} className='flex items-center gap-4'>
                    <span className='text-[#ff4829]'>{group.label}:</span>
                    <span>{group.items.join(' · ')}</span>
                  </span>
                ))}
              </m.div>
            </div>

            <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
              {SKILL_GROUPS.map((group, idx) => (
                <m.div
                  key={group.label}
                  {...revealProps(0.12 + idx * 0.06)}
                  className='rounded-xl border border-[#171412]/12 bg-[#fbf9f5] p-5 transition-colors hover:border-[#171412]/30'
                >
                  <p className='mb-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#ff4829] uppercase'>
                    {group.label}
                  </p>
                  <p className='font-[family-name:var(--font-ibm-plex-mono)] text-xs leading-relaxed text-[#171412]'>
                    {group.items.join(' · ')}
                  </p>
                </m.div>
              ))}
            </div>
          </div>
        </section>

        {/* LEETCODE BLOCK */}
        <section
          id='leetcode'
          aria-labelledby='leetcode-heading'
          className='mx-auto w-[min(100%-32px,1440px)] sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)] border-t border-[#171412]/12 py-16 lg:py-24'
        >
          <m.div
            {...revealProps(0)}
            className='rounded-2xl border border-[#171412]/12 bg-[#fbf9f5] p-8 sm:p-10'
          >
            <div className='mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
              <div>
                <p className='mb-2 flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#ff4829] uppercase'>
                  <Code2Icon className='h-4 w-4' strokeWidth={2} />
                  <span>Competitive Programming</span>
                </p>
                <h2
                  id='leetcode-heading'
                  className='font-[family-name:var(--font-inter)] text-3xl font-black tracking-[-0.03em] uppercase sm:text-4xl'
                >
                  LeetCode Solver
                </h2>
              </div>

              <a
                href='https://leetcode.com/u/Prabhat_09/'
                target='_blank'
                rel='noreferrer'
                className='inline-flex items-center gap-3 self-start rounded-full border border-[#171412]/35 px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#171412] uppercase transition-colors hover:bg-[#171412] hover:text-[#f6f4f0]'
              >
                <span>@Prabhat_09</span>
                <ArrowUpRightIcon className='h-4 w-4 text-[#ff4829]' strokeWidth={2} />
              </a>
            </div>

            <div className='grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6'>
              <div className='rounded-xl border border-[#171412]/10 bg-[#f6f4f0] p-4'>
                <p className='font-[family-name:var(--font-inter)] text-3xl font-black text-[#ff4829]'>
                  <AnimatedCounter target={276} />
                </p>
                <p className='mt-1 text-xs font-medium text-[#77716e] uppercase'>Problems Solved</p>
              </div>
              <div className='rounded-xl border border-[#171412]/10 bg-[#f6f4f0] p-4'>
                <p className='font-[family-name:var(--font-inter)] text-3xl font-black text-[#171412]'>
                  <AnimatedCounter target={100} />
                </p>
                <p className='mt-1 text-xs font-medium text-[#77716e] uppercase'>Easy</p>
              </div>
              <div className='rounded-xl border border-[#171412]/10 bg-[#f6f4f0] p-4'>
                <p className='font-[family-name:var(--font-inter)] text-3xl font-black text-[#171412]'>
                  <AnimatedCounter target={125} />
                </p>
                <p className='mt-1 text-xs font-medium text-[#77716e] uppercase'>Medium</p>
              </div>
              <div className='rounded-xl border border-[#171412]/10 bg-[#f6f4f0] p-4'>
                <p className='font-[family-name:var(--font-inter)] text-3xl font-black text-[#171412]'>
                  <AnimatedCounter target={51} />
                </p>
                <p className='mt-1 text-xs font-medium text-[#77716e] uppercase'>Hard</p>
              </div>
              <div className='rounded-xl border border-[#171412]/10 bg-[#f6f4f0] p-4'>
                <p className='font-[family-name:var(--font-inter)] text-3xl font-black text-[#171412]'>
                  <AnimatedCounter target={217} />
                </p>
                <p className='mt-1 text-xs font-medium text-[#77716e] uppercase'>Active Days</p>
              </div>
              <div className='rounded-xl border border-[#171412]/10 bg-[#f6f4f0] p-4'>
                <p className='font-[family-name:var(--font-inter)] text-3xl font-black text-[#171412]'>
                  <AnimatedCounter target={8} />
                </p>
                <p className='mt-1 text-xs font-medium text-[#77716e] uppercase'>Badges · 200 Days 2026</p>
              </div>
            </div>
          </m.div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id='contact'
          aria-labelledby='contact-heading'
          className='mx-auto w-[min(100%-32px,1440px)] sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)] border-t border-[#171412]/12 py-20 lg:py-28'
        >
          <m.div
            {...revealProps(0)}
            className='flex flex-col items-start justify-between gap-8 rounded-2xl bg-[#171412] p-8 text-[#f6f4f0] sm:p-12 lg:flex-row lg:items-center'
          >
            <div>
              <p className='mb-3 text-[11px] font-semibold tracking-[0.2em] text-[#ff4829] uppercase'>
                Get in Touch
              </p>
              <h2
                id='contact-heading'
                className='font-[family-name:var(--font-inter)] text-3xl font-black tracking-[-0.03em] uppercase sm:text-5xl'
              >
                Let&apos;s build something together.
              </h2>
              <p className='mt-4 max-w-xl text-sm leading-relaxed text-[#f6f4f0]/70'>
                Have an AI project in mind, want to collaborate, or just want to say hello? Reach out directly.
              </p>
              <div className='mt-5 flex flex-wrap gap-6 text-sm text-[#f6f4f0]/85'>
                <a
                  href='mailto:prabhattripathi9351@gmail.com'
                  className='inline-flex items-center gap-2 hover:text-[#ff4829]'
                >
                  <MailIcon className='h-4 w-4 text-[#ff4829]' strokeWidth={2} />
                  <span>prabhattripathi9351@gmail.com</span>
                </a>
                <a
                  href='https://www.linkedin.com/in/prabhat-tripathi-355733303/'
                  target='_blank'
                  rel='noreferrer'
                  className='inline-flex items-center gap-2 hover:text-[#ff4829]'
                >
                  <LinkIcon className='h-4 w-4 text-[#ff4829]' strokeWidth={2} />
                  <span>linkedin.com/in/prabhat-tripathi-355733303</span>
                </a>
              </div>
            </div>

            <a
              href='mailto:prabhattripathi9351@gmail.com'
              className='inline-flex shrink-0 items-center gap-3 rounded-full bg-[#ff4829] px-6 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#f6f4f0] uppercase transition-transform duration-300 hover:scale-[1.03]'
            >
              <MailIcon className='h-4 w-4' strokeWidth={2} />
              <span>Email Me</span>
            </a>
          </m.div>
        </section>

        {/* FOOTER */}
        <footer className='mx-auto w-[min(100%-32px,1440px)] sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)] border-t border-[#171412]/12 py-8 text-xs text-[#77716e]'>
          <div className='flex flex-col items-center justify-between gap-4 sm:flex-row'>
            <p>© {new Date().getFullYear()} Prabhat Tripathi. All rights reserved.</p>
            <div className='flex items-center gap-6'>
              <a href='#top' className='hover:text-[#171412]'>
                Back to top
              </a>
              <a href='#projects' className='hover:text-[#171412]'>
                Projects
              </a>
              <a href='#about' className='hover:text-[#171412]'>
                About
              </a>
              <a href='#leetcode' className='hover:text-[#171412]'>
                LeetCode
              </a>
            </div>
          </div>
        </footer>
      </div>
    </LazyMotion>
  )
}
