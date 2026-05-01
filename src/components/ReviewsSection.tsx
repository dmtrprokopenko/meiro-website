'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

/* Star SVG path for review cards */
const StarSvgPath = `M 7.085 0.677 C 7.451 -0.226 8.695 -0.226 9.061 0.677 L 10.757 4.874 L 15.16 5.236 C 16.109 5.314 16.493 6.531 15.771 7.168 L 12.416 10.124 L 13.44 14.544 C 13.661 15.495 12.654 16.247 11.843 15.738 L 8.073 13.37 L 4.303 15.738 C 3.492 16.247 2.485 15.494 2.706 14.544 L 3.73 10.124 L 0.375 7.168 C -0.347 6.531 0.037 5.315 0.986 5.236 L 5.389 4.873 L 7.085 0.677 Z`

const ReviewStar = ({ color }: { color: string }) => (
  <svg width="16" height="16" viewBox="0 0 16.146 15.902" fill="none" overflow="visible" style={{ flexShrink: 0 }}>
    <path d={StarSvgPath} fill={color}/>
  </svg>
)

const ReviewStars = ({ color }: { color: string }) => (
  <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '4px' }}>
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

/* G2 High Performer Badge SVG component */
function G2Badge({ season, year, category }: { season: string; year: string; category?: string }) {
  const isWinter = season === 'WINTER'
  return (
    <svg width="89" height="107" viewBox="0 0 89 107" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      {/* Shield background */}
      <path d="M 2 2 L 87 2 L 87 72 Q 87 95 44.5 105 Q 2 95 2 72 Z" fill="white" stroke="#E5E7EB" strokeWidth="1"/>
      {/* Top header bar */}
      {isWinter ? (
        <rect x="2" y="2" width="85" height="22" rx="2" fill="#FF4F00"/>
      ) : (
        <>
          <rect x="2" y="2" width="85" height="22" rx="2" fill="white"/>
          <text x="44.5" y="17" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="700" fill="#333">{season} {year}</text>
        </>
      )}
      {/* G2 logo top-right */}
      <rect x="68" y="4" width="17" height="18" rx="3" fill="#FF4F00"/>
      <text x="76.5" y="16.5" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="900" fill="white">G2</text>
      {/* Winter label */}
      {isWinter && (
        <text x="38" y="17" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="700" fill="white">{season}</text>
      )}
      {/* "High" text */}
      <text x="44.5" y="40" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="900" fill="#1F2937">High</text>
      {/* "Performer" text */}
      <text x="44.5" y="57" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="900" fill="#1F2937">Performer</text>
      {/* Category (if any) */}
      {category && (
        <text x="44.5" y="70" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="600" fill="#6B7280">{category}</text>
      )}
      {/* Orange/yellow bottom banner */}
      <path d={isWinter
        ? "M 2 80 Q 2 95 44.5 105 Q 87 95 87 80 L 87 75 L 2 75 Z"
        : "M 2 82 Q 2 95 44.5 105 Q 87 95 87 82 L 87 75 L 2 75 Z"
      } fill="#FFB800"/>
      {/* Year / season text in bottom */}
      {isWinter ? (
        <>
          <rect x="12" y="77" width="65" height="14" rx="2" fill="#FF4F00"/>
          <text x="44.5" y="88" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="800" fill="white">WINTER</text>
          <text x="44.5" y="100" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="800" fill="white">{year}</text>
        </>
      ) : (
        <text x="44.5" y="99" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="700" fill="white">{year}</text>
      )}
    </svg>
  )
}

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
    avatar: '/images/avatar-2.jpg',
    starColor: 'rgb(213, 254, 82)',
  },
  {
    id: 'r2',
    title: 'A Game Changer!',
    text: "When I found Meiro, BOOM. Not only can I use Meiro for grammar tests, level assessments and comprehension quizzes but this has changed the ball-game in regards to my promotions and marketing too.",
    name: 'Steve Smith',
    avatar: '/images/avatar-1.jpg',
    starColor: 'rgb(213, 254, 82)',
  },
  {
    id: 'r3',
    title: 'Its a great quiz generator for leads',
    text: 'I already am seeing success with my quiz. The quizzes are easy to build and the UI is excellent. The roadmap shows a lot of great features I need and the owner seems excited to build them out.',
    name: 'Calvin H.',
    avatar: '/images/avatar-3.png',
    starColor: 'rgb(213, 254, 82)',
  },
]

function ReviewCard({ review }: { review: ReviewData }) {
  return (
    <div
      style={{
        backgroundColor: '#171818',
        borderRadius: '20px',
        padding: '24px',
        width: '620px',
        height: '258px',
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        overflow: 'hidden',
      }}
    >
      {/* Text section */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
        <div
          style={{
            fontFamily: '"TT Hoves Medium", sans-serif',
            fontSize: '18px',
            fontWeight: 400,
            lineHeight: '130%',
            color: '#fff',
            width: '100%',
          }}
        >
          {review.title}
        </div>
        <p
          style={{
            fontFamily: '"TT Hoves Regular", sans-serif',
            fontSize: '17px',
            fontWeight: 400,
            lineHeight: '145%',
            color: '#ced1d1',
            width: '100%',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {review.text}
        </p>
      </div>

      {/* Divider */}
      <div style={{ backgroundColor: '#2e3030', width: '100%', height: '1px', flexShrink: 0 }} />

      {/* Bottom row */}
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '14px', flex: '1 0 0', overflow: 'hidden' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', overflow: 'hidden', flexShrink: 0, position: 'relative' }}>
            <Image
              src={review.avatar}
              alt={review.name}
              width={42}
              height={42}
              style={{ width: '42px', height: '42px', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <span style={{ fontFamily: '"TT Hoves Medium", sans-serif', fontSize: '17px', fontWeight: 400, lineHeight: '140%', color: '#fff', whiteSpace: 'pre' }}>
            {review.name}
          </span>
        </div>
        <ReviewStars color={review.starColor} />
      </div>
    </div>
  )
}

export default function ReviewsSection() {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const CARD_WIDTH = 620
  const GAP = 20

  const scrollTo = (index: number) => {
    if (!carouselRef.current) return
    const target = index * (CARD_WIDTH + GAP)
    carouselRef.current.scrollTo({ left: target, behavior: 'smooth' })
    setActiveIndex(index)
  }

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % reviews.length
        scrollTo(next)
        return next
      })
    }, 4000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleScroll = () => {
    if (!carouselRef.current) return
    const idx = Math.round(carouselRef.current.scrollLeft / (CARD_WIDTH + GAP))
    setActiveIndex(idx)
  }

  return (
    <section
      id="review"
      style={{
        backgroundColor: '#0e0f0f',
        padding: '100px 0 120px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
      }}
    >
      <div
        style={{
          width: '1200px',
          maxWidth: 'calc(100% - 48px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '50px',
        }}
      >
        {/* Centered heading */}
        <h2
          style={{
            fontFamily: '"TT Hoves Medium", sans-serif',
            fontSize: '24px',
            fontWeight: 400,
            lineHeight: '140%',
            color: '#fff',
            textAlign: 'center',
            width: '100%',
            margin: 0,
          }}
        >
          Loved by 30,000+ happy users
        </h2>

        {/* Two-column layout: ratings+badges | review carousel */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'flex-start',
            gap: '60px',
            width: '100%',
          }}
        >
          {/* Left column: G2 + TrustPilot badges + G2 award badges */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '32px',
              flexShrink: 0,
              width: '480px',
            }}
          >
            {/* Rating badges row */}
            <div style={{ display: 'flex', flexDirection: 'row', gap: '16px', width: '100%' }}>
              {/* G2 badge */}
              <Link
                href="https://www.g2.com/products/meiro-ai/reviews"
                target="_blank"
                rel="noopener"
                style={{
                  flex: '1 0 0',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  backgroundColor: '#171818',
                  borderRadius: '16px',
                  border: '1px solid #171818',
                  textDecoration: 'none',
                  transition: 'border-color 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = '#2e3030')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = '#171818')}
              >
                <Image src="/images/g2-logo.svg" alt="G2" width={32} height={32} style={{ flexShrink: 0 }} />
                <div style={{ width: '1px', alignSelf: 'stretch', backgroundColor: '#2e3030', flexShrink: 0 }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontFamily: '"TT Hoves Medium", sans-serif', fontSize: '15px', color: '#fff', whiteSpace: 'pre' }}>G2</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ display: 'flex', gap: '3px' }}>
                      <G2StarFull /><G2StarFull /><G2StarFull /><G2StarFull /><G2HalfStar />
                    </div>
                    <span style={{ fontFamily: '"TT Hoves Medium", sans-serif', fontSize: '14px', color: '#ced1d1' }}>4.9/5.0</span>
                  </div>
                </div>
              </Link>

              {/* TrustPilot badge */}
              <Link
                href="https://www.trustpilot.com/review/meiro.cc"
                target="_blank"
                rel="noopener"
                style={{
                  flex: '1 0 0',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  backgroundColor: '#171818',
                  borderRadius: '16px',
                  border: '1px solid #171818',
                  textDecoration: 'none',
                  transition: 'border-color 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = '#2e3030')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = '#171818')}
              >
                <Image src="/images/trustpilot-logo.svg" alt="Trustpilot" width={32} height={32} style={{ flexShrink: 0 }} />
                <div style={{ width: '1px', alignSelf: 'stretch', backgroundColor: '#2e3030', flexShrink: 0 }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontFamily: '"TT Hoves Medium", sans-serif', fontSize: '15px', color: '#fff', whiteSpace: 'pre' }}>Trust Pilot</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ display: 'flex', gap: '3px' }}>
                      <TpStarFull /><TpStarFull /><TpStarFull /><TpStarFull /><TpHalfStar />
                    </div>
                    <span style={{ fontFamily: '"TT Hoves Medium", sans-serif', fontSize: '14px', color: '#ced1d1' }}>4.6/5.0</span>
                  </div>
                </div>
              </Link>
            </div>

            {/* G2 award badges row */}
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '16px' }}>
              <G2Badge season="WINTER" year="2025" />
              <G2Badge season="SPRING" year="2025" />
              <G2Badge season="SPRING" year="2025" category="SMALL BUSINESS" />
            </div>
          </div>

          {/* Right: review carousel */}
          <div
            style={{
              flex: '1 0 0',
              minWidth: 0,
              height: '258px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              ref={carouselRef}
              onScroll={handleScroll}
              style={{
                display: 'flex',
                flexDirection: 'row',
                gap: `${GAP}px`,
                height: '258px',
                overflowX: 'auto',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                scrollSnapType: 'x mandatory',
                WebkitOverflowScrolling: 'touch',
              }}
              className="scrollbar-hide"
            >
              {reviews.map((review) => (
                <div key={review.id} style={{ scrollSnapAlign: 'start', flexShrink: 0 }}>
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>

            {/* Dot indicators */}
            <div
              style={{
                position: 'absolute',
                bottom: '-28px',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                gap: '8px',
              }}
            >
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    if (intervalRef.current) clearInterval(intervalRef.current)
                    scrollTo(i)
                  }}
                  style={{
                    width: i === activeIndex ? '20px' : '8px',
                    height: '8px',
                    borderRadius: '4px',
                    backgroundColor: i === activeIndex ? '#d5fe52' : '#2e3030',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    transition: 'width 0.3s, background-color 0.3s',
                  }}
                  aria-label={`Review ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
