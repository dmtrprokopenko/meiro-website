'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

/* Star SVG path for review cards */
const StarSvgPath = `M 7.085 0.677 C 7.451 -0.226 8.695 -0.226 9.061 0.677 L 10.757 4.874 L 15.16 5.236 C 16.109 5.314 16.493 6.531 15.771 7.168 L 12.416 10.124 L 13.44 14.544 C 13.661 15.495 12.654 16.247 11.843 15.738 L 8.073 13.37 L 4.303 15.738 C 3.492 16.247 2.485 15.494 2.706 14.544 L 3.73 10.124 L 0.375 7.168 C -0.347 6.531 0.037 5.315 0.986 5.236 L 5.389 4.873 L 7.085 0.677 Z`

const ReviewStar = ({ color }: { color: string }) => (
  <svg width="16" height="16" viewBox="0 0 16.146 15.902" fill="none" overflow="visible" className="flex-shrink-0">
    <path d={StarSvgPath} fill={color}/>
  </svg>
)

const ReviewStars = ({ color }: { color: string }) => (
  <div className="flex flex-row items-center gap-1">
    {Array.from({ length: 5 }).map((_, i) => (
      <ReviewStar key={i} color={color} />
    ))}
  </div>
)

/* G2 Stars (orange-red) — 4 full + 1 half for 4.9 */
const G2StarFull = () => (
  <svg width="14" height="14" viewBox="0 0 16.146 15.902" fill="none" overflow="visible">
    <path d={StarSvgPath} fill="rgb(255, 73, 44)"/>
  </svg>
)
const G2HalfStar = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" overflow="visible">
    <path d="M 8 0 C 8.399 0 8.797 0.228 8.978 0.682 L 10.66 4.904 L 15.024 5.268 C 15.964 5.347 16.344 6.571 15.628 7.212 L 12.304 10.187 L 13.318 14.633 C 13.538 15.591 12.54 16.347 11.736 15.835 L 8 13.452 Z" fill="rgb(255, 73, 44)"/>
    <path d="M 8 13.452 L 4.264 15.834 C 3.46 16.347 2.463 15.59 2.682 14.633 L 3.696 10.187 L 0.372 7.212 C -0.344 6.572 0.037 5.347 0.976 5.268 L 5.34 4.904 L 7.02 0.682 C 7.172 0.272 7.563 0 8 0 Z" fill="rgb(255, 73, 44)" opacity="0.35"/>
  </svg>
)

/* TrustPilot Stars (green) — 4 full + 1 half for 4.6 */
const TpStarFull = () => (
  <svg width="14" height="14" viewBox="0 0 16.146 15.902" fill="none" overflow="visible">
    <path d={StarSvgPath} fill="rgb(0, 182, 122)"/>
  </svg>
)
const TpHalfStar = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" overflow="visible">
    <path d="M 8 0 C 8.399 0 8.797 0.228 8.978 0.682 L 10.66 4.904 L 15.024 5.268 C 15.964 5.347 16.344 6.571 15.628 7.212 L 12.304 10.187 L 13.318 14.633 C 13.538 15.591 12.54 16.347 11.736 15.835 L 8 13.452 Z" fill="rgb(0, 182, 122)"/>
    <path d="M 8 13.452 L 4.264 15.834 C 3.46 16.347 2.463 15.59 2.682 14.633 L 3.696 10.187 L 0.372 7.212 C -0.344 6.572 0.037 5.347 0.976 5.268 L 5.34 4.904 L 7.02 0.682 C 7.172 0.272 7.563 0 8 0 Z" fill="rgb(0, 182, 122)" opacity="0.35"/>
  </svg>
)

interface ReviewData {
  id: string
  title: string
  text: string
  name: string
  avatar: string
  starColor: string
}

const reviews: ReviewData[] = [
  {
    id: 'r1',
    title: 'A very robust platform & I love using it!',
    text: 'A very robust platform that enables me to gain leads through quizzes, carry out client check-ins and assessments. Meiro has many customisation options and the ability to embed on my website. I love this platform and look forward to its continued growth. Keep up the great work, guys!',
    name: 'Luke S.',
    avatar: '/images/avatar-2.webp',
    starColor: 'rgb(0, 182, 122)',
  },
  {
    id: 'r2',
    title: 'A Game Changer!',
    text: "When I found Meiro, BOOM. Not only can I use Meiro for grammar tests, level assessments and comprehension quizzes but this has changed the ball-game in regards to my promotions and marketing too.",
    name: 'Steve Smith',
    avatar: '/images/avatar-1.jpg',
    starColor: 'rgb(255, 73, 44)',
  },
  {
    id: 'r3',
    title: 'Its a great quiz generator for leads',
    text: 'I already am seeing success with my quiz. The quizzes are easy to build and the UI is excellent. The roadmap shows a lot of great features I need and the owner seems excited to build them out.',
    name: 'Calvin H.',
    avatar: '/images/avatar-3.png',
    starColor: 'rgb(0, 182, 122)',
  },
]

function ReviewCard({ review, fixedHeight = true }: { review: ReviewData; fixedHeight?: boolean }) {
  return (
    <div
      className={[
        'bg-m-800 rounded-[20px] p-6 w-full flex-shrink-0 flex flex-col justify-between items-start overflow-hidden',
        fixedHeight ? 'h-[258px]' : 'h-auto gap-5',
      ].join(' ')}
    >
      {/* Text section */}
      <div className="flex flex-col gap-2 w-full">
        <div className="font-tt-medium text-[18px] leading-[130%] text-white w-full">
          {review.title}
        </div>
        <p className="font-tt-regular text-[17px] leading-[145%] text-m-100 w-full m-0">
          {review.text}
        </p>
      </div>

      {/* Divider */}
      <div className="bg-m-600 w-full h-px flex-shrink-0" />

      {/* Bottom row */}
      <div className="flex flex-row items-center justify-between w-full">
        <div className="flex flex-row items-center gap-3.5 flex-1 overflow-hidden">
          <div className="relative w-[42px] h-[42px] rounded-xl overflow-hidden flex-shrink-0">
            <Image
              src={review.avatar}
              alt={review.name}
              width={42}
              height={42}
              className="w-[42px] h-[42px] object-cover block"
            />
          </div>
          <span className="font-tt-medium text-[17px] leading-[140%] text-white whitespace-pre">
            {review.name}
          </span>
        </div>
        <ReviewStars color={review.starColor} />
      </div>
    </div>
  )
}

const CARD_GAP = 16

/* Shared carousel — used in both desktop (fixedHeight) and mobile (auto height) */
function ReviewCarousel({ fixedHeight = true }: { fixedHeight?: boolean }) {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const scrollDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const dragRef = useRef({ down: false, startX: 0, startScroll: 0, moved: false, lastDx: 0 })

  /* Wrap-around threshold: if user drags this many px past the edge,
     snap to the opposite end instead of clamping. */
  const WRAP_THRESHOLD = 60

  const AUTOPLAY_MS = 7500

  const scrollToIndex = useCallback((index: number, behavior: ScrollBehavior = 'smooth') => {
    const el = carouselRef.current
    if (!el) return
    const w = el.clientWidth
    if (w === 0) return
    el.scrollTo({ left: index * (w + CARD_GAP), behavior })
  }, [])

  const advance = useCallback(() => {
    const el = carouselRef.current
    if (!el || el.clientWidth === 0) return
    const cur = Math.round(el.scrollLeft / (el.clientWidth + CARD_GAP))
    const next = (cur + 1) % reviews.length
    setActiveIndex(next)
    scrollToIndex(next)
  }, [scrollToIndex])

  const startAutoplay = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    intervalRef.current = setInterval(advance, AUTOPLAY_MS)
  }, [advance])

  const stopAutoplay = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  useEffect(() => {
    startAutoplay()
    return () => {
      stopAutoplay()
      if (scrollDebounceRef.current) clearTimeout(scrollDebounceRef.current)
    }
  }, [startAutoplay, stopAutoplay])

  const handleScroll = useCallback(() => {
    if (scrollDebounceRef.current) clearTimeout(scrollDebounceRef.current)
    scrollDebounceRef.current = setTimeout(() => {
      const el = carouselRef.current
      if (!el || el.clientWidth === 0) return
      const idx = Math.round(el.scrollLeft / (el.clientWidth + CARD_GAP))
      setActiveIndex((prev) => (prev === idx ? prev : idx))
    }, 120)
  }, [])

  const goTo = useCallback((index: number) => {
    stopAutoplay()
    scrollToIndex(index)
    setActiveIndex(index)
    startAutoplay()
  }, [scrollToIndex, startAutoplay, stopAutoplay])

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = carouselRef.current
    if (!el) return
    if (e.pointerType === 'mouse' && e.button !== 0) return
    e.preventDefault()
    stopAutoplay()
    dragRef.current = { down: true, startX: e.clientX, startScroll: el.scrollLeft, moved: false, lastDx: 0 }
    el.style.scrollBehavior = 'auto'
    el.style.scrollSnapType = 'none'
    el.style.cursor = 'grabbing'
    try { el.setPointerCapture(e.pointerId) } catch {}
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.down) return
    const el = carouselRef.current
    if (!el) return
    const dx = e.clientX - dragRef.current.startX
    dragRef.current.lastDx = dx
    if (Math.abs(dx) > 4) dragRef.current.moved = true
    el.scrollLeft = dragRef.current.startScroll - dx
  }

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.down) return
    const el = carouselRef.current
    if (!el) return
    const wasDragged = dragRef.current.moved
    const lastDx = dragRef.current.lastDx
    dragRef.current.down = false
    el.style.scrollBehavior = 'smooth'
    el.style.scrollSnapType = 'x mandatory'
    el.style.cursor = 'grab'
    try { el.releasePointerCapture(e.pointerId) } catch {}
    if (el.clientWidth > 0) {
      const step = el.clientWidth + CARD_GAP
      const last = reviews.length - 1
      const rawIdx = Math.round(el.scrollLeft / step)
      const maxScroll = el.scrollWidth - el.clientWidth
      // Wrap-around: if user pushed past an edge with enough force, jump to opposite end.
      // dx < 0 → dragging forward; dx > 0 → dragging backward.
      let idx = Math.max(0, Math.min(last, rawIdx))
      if (wasDragged) {
        if (lastDx < -WRAP_THRESHOLD && el.scrollLeft >= maxScroll - 1 && rawIdx >= last) {
          idx = 0
        } else if (lastDx > WRAP_THRESHOLD && el.scrollLeft <= 1 && rawIdx <= 0) {
          idx = last
        }
      }
      el.scrollTo({ left: idx * step, behavior: 'smooth' })
      setActiveIndex(idx)
    }
    startAutoplay()
    if (wasDragged) {
      const suppressClick = (ev: MouseEvent) => { ev.stopPropagation(); ev.preventDefault() }
      window.addEventListener('click', suppressClick, { capture: true, once: true })
      setTimeout(() => window.removeEventListener('click', suppressClick, { capture: true } as EventListenerOptions), 50)
    }
  }

  return (
    <div className="flex-1 min-w-0 flex flex-col gap-2">
      {/* Carousel track */}
      <div
        ref={carouselRef}
        onScroll={handleScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        className={[
          'scrollbar-hide flex flex-row gap-4 w-full overflow-x-auto overflow-y-hidden snap-x snap-mandatory cursor-grab select-none',
          fixedHeight ? 'h-[258px]' : 'h-auto',
        ].join(' ')}
        style={{
          // Initial inline styles needed because JS toggles them on drag
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
          touchAction: 'pan-y',
        }}
      >
        {reviews.map((review) => (
          <div
            key={review.id}
            className="flex-[0_0_100%] w-full"
            style={{ scrollSnapAlign: 'start', scrollSnapStop: 'always' }}
          >
            <ReviewCard review={review} fixedHeight={fixedHeight} />
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      <div className="flex gap-0 items-center justify-center">
        {reviews.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className="bg-transparent border-none m-0 px-1 py-3.5 cursor-pointer flex items-center justify-center"
            aria-label={`Review ${i + 1}`}
          >
            <span
              className={[
                'block h-2 rounded-[4px] transition-[width,background-color] duration-300 ease-in-out',
                i === activeIndex ? 'w-5 bg-lime-primary' : 'w-2 bg-m-600',
              ].join(' ')}
            />
          </button>
        ))}
      </div>
    </div>
  )
}

/* Shared badge components */
function G2BadgeLink({ fullWidth }: { fullWidth?: boolean }) {
  return (
    <Link
      href="https://www.g2.com/products/meiro-ai/reviews"
      target="_blank"
      rel="noopener"
      className={[
        'flex flex-row items-center gap-3 pl-3.5 pr-4 py-2 bg-m-800 rounded-2xl border border-m-800 transition-colors duration-150 hover:border-m-600',
        fullWidth ? 'w-full' : 'flex-1',
      ].join(' ')}
    >
      <Image src="/images/g2-logo.svg" alt="G2" width={32} height={32} className="flex-shrink-0" />
      <div className="w-px self-stretch bg-m-600 flex-shrink-0" />
      <div className="flex flex-col gap-1">
        <span className="font-tt-medium text-[15px] text-white whitespace-pre">G2</span>
        <div className="flex items-center gap-2">
          <div className="flex gap-[3px]">
            <G2StarFull /><G2StarFull /><G2StarFull /><G2StarFull /><G2HalfStar />
          </div>
          <span className="font-tt-medium text-[14px] text-m-100">4.9/5.0</span>
        </div>
      </div>
    </Link>
  )
}

function TrustPilotBadgeLink({ fullWidth }: { fullWidth?: boolean }) {
  return (
    <Link
      href="https://www.trustpilot.com/review/meiro.cc"
      target="_blank"
      rel="noopener"
      className={[
        'flex flex-row items-center gap-3 pl-3.5 pr-4 py-2 bg-m-800 rounded-2xl border border-m-800 transition-colors duration-150 hover:border-m-600',
        fullWidth ? 'w-full' : 'flex-1',
      ].join(' ')}
    >
      <Image src="/images/trustpilot-logo.svg" alt="Trustpilot" width={32} height={32} className="flex-shrink-0" />
      <div className="w-px self-stretch bg-m-600 flex-shrink-0" />
      <div className="flex flex-col gap-1">
        <span className="font-tt-medium text-[15px] text-white whitespace-pre">Trust Pilot</span>
        <div className="flex items-center gap-2">
          <div className="flex gap-[3px]">
            <TpStarFull /><TpStarFull /><TpStarFull /><TpStarFull /><TpHalfStar />
          </div>
          <span className="font-tt-medium text-[14px] text-m-100">4.6/5.0</span>
        </div>
      </div>
    </Link>
  )
}

function G2AwardBadges() {
  return (
    <>
      <Image src="/images/g2-badge-1.svg" alt="G2 High Performer Winter 2025" width={87} height={100} className="flex-shrink-0" />
      <Image src="/images/g2-badge-2.svg" alt="G2 High Performer Spring 2025" width={87} height={100} className="flex-shrink-0" />
      <Image src="/images/g2-badge-3.svg" alt="G2 High Performer Spring 2025 Small Business" width={87} height={100} className="flex-shrink-0" />
    </>
  )
}

export default function ReviewsSection() {
  return (
    <section
      id="review"
      className="px-3 md:px-6 bg-m-900 w-full pt-[120px] pb-[120px] flex flex-col items-center"
    >
      <div className="w-[1280px] max-w-full flex flex-col items-center gap-[42px]">
        {/* Centered heading */}
        <h2 className="font-tt-medium text-[24px] leading-[140%] text-white text-center w-full m-0">
          Loved by 30,000+ happy users
        </h2>

        {/* ── DESKTOP: two-column layout ── */}
        <div className="hidden lg:flex flex-row items-start gap-[72px] w-full">
          {/* Left column: rating badges + G2 award badges */}
          <div className="flex flex-col items-start gap-12 w-[520px] flex-shrink-0">
            <div className="flex flex-row gap-[18px] w-full">
              <G2BadgeLink />
              <TrustPilotBadgeLink />
            </div>
            <div className="flex flex-row items-start gap-6">
              <G2AwardBadges />
            </div>
          </div>

          {/* Right: carousel */}
          <ReviewCarousel fixedHeight />
        </div>

        {/* ── MOBILE: stacked layout ── */}
        <div className="flex lg:hidden flex-col gap-5 w-full">
          {/* Rating badges — full-width, stacked */}
          <div className="flex flex-col gap-2.5 w-full">
            <G2BadgeLink fullWidth />
            <TrustPilotBadgeLink fullWidth />
          </div>

          {/* G2 award badges — horizontal scroll */}
          <div className="scrollbar-hide flex flex-row gap-3 overflow-x-auto">
            <G2AwardBadges />
          </div>

          {/* Carousel — auto height, same drag/autoplay logic */}
          <ReviewCarousel fixedHeight={false} />
        </div>
      </div>
    </section>
  )
}
