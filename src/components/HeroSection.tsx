'use client'

import { useRef, useState, useEffect } from 'react'
import Link from 'next/link'

const StarIcon = ({ size = 38, ariaHidden = false, uid = 'sg' }: { size?: number; ariaHidden?: boolean; uid?: string }) => (
  <svg width={size} height={size} viewBox="0 0 37 38" fill="none" className="flex-shrink-0" aria-hidden={ariaHidden}>
    <path d="M0 .5h37v37H0V.5Z" fill={`url(#${uid})`}/>
    <path fillRule="evenodd" clipRule="evenodd" d="M21.372 9.7a1.42 1.42 0 0 0 1.42 1.418h2.673v2.675a1.42 1.42 0 0 0 1.42 1.418h5.352v6.112h-5.353a1.42 1.42 0 0 0-1.419 1.42v2.673h-2.674a1.42 1.42 0 0 0-1.419 1.42v5.352h-6.111v-5.353a1.42 1.42 0 0 0-1.42-1.419h-2.673v-2.674a1.42 1.42 0 0 0-1.42-1.419H4.397v-6.112H9.75c.783 0 1.418-.635 1.418-1.418v-2.675h2.675c.783 0 1.418-.635 1.418-1.418V4.347h6.112V9.7Zm-3.818 1.375h1.524v1.79a4.64 4.64 0 0 0 4.64 4.64h1.79v1.524h-1.79a4.64 4.64 0 0 0-4.64 4.64v1.79h-1.524v-1.79a4.64 4.64 0 0 0-4.64-4.64h-1.79v-1.524h1.79a4.64 4.64 0 0 0 4.64-4.64v-1.79Z" fill="#0E0F0F"/>
    <defs>
      <linearGradient id={uid} x1="2.498" y1="7.142" x2="67.255" y2="29.151" gradientUnits="userSpaceOnUse">
        <stop stopColor="#D5FE52"/>
        <stop offset="1" stopColor="#82F9D9"/>
      </linearGradient>
    </defs>
  </svg>
)

const DashIcon = ({ width = 92, height = 38, ariaHidden = false, uid = 'dg' }: { width?: number; height?: number; ariaHidden?: boolean; uid?: string }) => (
  <svg width={width} height={height} viewBox="0 0 91 38" fill="none" className="flex-shrink-0" aria-hidden={ariaHidden}>
    <path d="M0 .5h90.686v37H0V.5Z" fill={`url(#${uid})`}/>
    <path d="M6.006 21.428h70.212v2.495c0 1.985-.506 2.495-2.474 2.495H71.27v4.991h4.948v-2.495c0-1.985.506-2.496 2.474-2.496h2.474v-4.99h4.948v-4.991h-4.948v-4.99h-2.474c-1.968 0-2.474-.511-2.474-2.496V6.456H71.27v4.99h2.474c1.968 0 2.474.51 2.474 2.496v2.495H6.006v4.99Z" fill="#0E0F0F"/>
    <defs>
      <linearGradient id={uid} x1="2.498" y1="7.142" x2="67.255" y2="29.151" gradientUnits="userSpaceOnUse">
        <stop stopColor="#BEE7FF"/>
        <stop offset="1" stopColor="#DBCBFF"/>
      </linearGradient>
    </defs>
  </svg>
)

const CheckIcon = ({ uid }: { uid: string }) => (
  <svg width="22" height="22" fill="none" viewBox="0 0 22 22" className="flex-shrink-0">
    <path fillRule="evenodd" clipRule="evenodd" d="M2.063 11A8.937 8.937 0 0 1 11 2.062 8.937 8.937 0 0 1 19.938 11 8.937 8.937 0 0 1 11 19.938 8.937 8.937 0 0 1 2.062 11Zm12.246-1.663a.687.687 0 1 0-1.118-.8l-2.966 4.153-1.49-1.488a.687.687 0 0 0-.97.971l2.062 2.063a.686.686 0 0 0 1.045-.086l3.437-4.813Z" fill={`url(#${uid})`}/>
    <defs>
      <radialGradient id={uid} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="rotate(47.107 -2.872 6.206) scale(21.6179)">
        <stop offset=".015" stopColor="#D5FE52"/>
        <stop offset=".302" stopColor="#FFE0C9"/>
        <stop offset=".572" stopColor="#FED8E7"/>
        <stop offset="1" stopColor="#DBCBFF"/>
      </radialGradient>
    </defs>
  </svg>
)

/* Decorative gradient blob behind hero video — used inline (Tailwind JIT can't see template literals) */
const HERO_GRADIENT = 'linear-gradient(270deg,#dbcbff 0%,#fed8e7 32.95%,#ffe0c9 60.27%,#d5fe52 100%)'

const HEADLINE_WORD = 'font-tt-demibold text-[50px] leading-[140%] text-white whitespace-pre'

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const modalVideoRef = useRef<HTMLVideoElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    function onScroll() {
      const progress = Math.min(1, window.scrollY / 320)
      setScrollProgress(progress)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close modal on Escape, lock body scroll while open
  useEffect(() => {
    if (!modalOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setModalOpen(false) }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [modalOpen])

  function openModal() { setModalOpen(true) }
  function closeModal() {
    const v = modalVideoRef.current
    if (v) { v.pause(); v.currentTime = 0 }
    setModalOpen(false)
  }

  const textOpacity = 1 - scrollProgress
  const gradientOpacity = 1 - scrollProgress * 0.9

  return (
    <section id="hero" className="relative w-full bg-m-900 overflow-visible">

      {/* ── DESKTOP ── sticky text + scroll fade */}
      <div
        className="hidden md:flex sticky top-[174px] z-0 flex-col items-center justify-center gap-[25px] w-full pb-[60px] will-change-[opacity]"
        style={{ opacity: textOpacity }}
      >
        <div className="flex flex-col items-center gap-[30px] w-min">
          <div className="flex flex-col items-center gap-5 w-[740px] max-w-[100vw]">
            <h1
              aria-label="Create interactive content in minutes without limits"
              className="flex flex-col items-center gap-1.5 w-full m-0"
            >
              <div className="flex flex-wrap items-center justify-center gap-[15px] w-full">
                <span className={HEADLINE_WORD}>Create</span>
                <StarIcon ariaHidden />
                <span className={HEADLINE_WORD}>interactive content</span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-[15px] w-full">
                <span className={HEADLINE_WORD}>in minutes</span>
                <DashIcon ariaHidden />
                <span className={HEADLINE_WORD}>without limits</span>
              </div>
            </h1>
            <p className="font-tt-regular text-[20px] leading-[150%] text-m-100 text-center w-[620px] max-w-full">
              Transform your brand&apos;s growth with AI-powered quizzes and tests – drive leads, engage audiences, and boost your brand recognition
            </p>
          </div>
          <div className="flex flex-col items-center gap-5 w-full">
            <Link
              href="https://app.meiro.cc/login?utm_source=website&utm_content=hero_block"
              target="_blank" rel="noopener"
              className="flex items-center justify-center flex-shrink-0 h-14 px-7 rounded-[18px] bg-lime-primary text-m-900 font-tt-medium text-[17px] leading-[125%] whitespace-pre transition-colors duration-150 hover:bg-lime-300"
            >
              Get started – it&apos;s free
            </Link>
            <div className="flex flex-row items-center gap-[30px]">
              <div className="flex items-center gap-2">
                <CheckIcon uid="chk1" />
                <span className="font-tt-regular text-[15px] text-m-100 whitespace-pre">10-day free trial</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckIcon uid="chk2" />
                <span className="font-tt-regular text-[15px] text-m-100 whitespace-pre">No credit card needed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── MOBILE ── normal flow, no sticky, no animation */}
      <div className="flex md:hidden px-3 flex-col items-center gap-6 w-full pt-[100px] pb-10">
        <h1
          aria-label="Create interactive content in minutes without limits"
          className="flex flex-col items-center gap-0.5 w-full m-0 text-center font-tt-demibold text-[34px] leading-[130%] text-white"
        >
          <span className="inline-flex items-center gap-2.5">
            Create
            <StarIcon size={32} ariaHidden uid="sg-m" />
          </span>
          <span>interactive content</span>
          <span className="inline-flex items-center gap-2.5">
            in minutes
            <DashIcon width={76} height={32} ariaHidden uid="dg-m" />
          </span>
          <span>without limits</span>
        </h1>

        <p className="font-tt-regular text-[17px] leading-[150%] text-m-100 text-center w-full">
          Transform your brand&apos;s growth with AI-powered quizzes and tests – drive leads, engage audiences, and boost your brand recognition
        </p>

        <Link
          href="https://app.meiro.cc/login?utm_source=website&utm_content=hero_block"
          target="_blank" rel="noopener"
          className="flex items-center justify-center w-full h-[52px] px-6 rounded-2xl bg-lime-primary text-m-900 font-tt-medium text-[17px]"
        >
          Get started – it&apos;s free
        </Link>

        <div className="flex flex-row items-center gap-6">
          <div className="flex items-center gap-2">
            <CheckIcon uid="chk1m" />
            <span className="font-tt-regular text-[14px] text-m-100">10-day free trial</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckIcon uid="chk2m" />
            <span className="font-tt-regular text-[14px] text-m-100">No credit card needed</span>
          </div>
        </div>
      </div>

      {/* ── VIDEO + GRADIENT (shared, desktop paddingTop handled by sticky offset) ── */}

      {/* Desktop spacer so sticky text has room above video */}
      <div className="hidden md:block h-[174px]" />

      {/* Desktop video */}
      <div className="hidden md:block relative w-full h-[675px] z-[1]">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1160px] h-[420px] rounded-[180px] blur-[40px] pointer-events-none will-change-[opacity]"
          style={{ background: HERO_GRADIENT, opacity: gradientOpacity * 0.8 }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1280px] max-w-[100vw] h-[675px]">
          <button
            onClick={openModal}
            aria-label="Play video"
            className="hero-video-btn block w-full h-full p-0 rounded-[45px] overflow-hidden border border-[rgb(22,23,23)] relative bg-transparent cursor-pointer"
          >
            <video
              ref={videoRef}
              src="/video/hero.mp4"
              loop muted playsInline autoPlay
              poster="https://framerusercontent.com/images/ZFdqU53lnXYMCFo7mFG7Ri2hI.jpeg"
              className="w-full h-full block object-cover object-center bg-m-800 pointer-events-none"
            />
            <div className="hero-play-overlay absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <svg width="80" height="80" fill="none" viewBox="0 0 80 80">
                <rect width="80" height="80" rx="40" fill="#fff" fillOpacity="0.95"/>
                <path fillRule="evenodd" clipRule="evenodd" d="M31.625 32.066c0-1.782 1.911-2.912 3.474-2.054l14.425 7.935c1.618.89 1.618 3.217 0 4.107L35.1 49.989c-1.563.858-3.474-.271-3.474-2.054l-.001-15.869Z" fill="#0E0F0F"/>
              </svg>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile video */}
      <div className="flex md:hidden px-3 w-full pb-10 flex-col relative">
        {/* Subtle gradient glow behind card */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[60%] rounded-[120px] blur-[60px] opacity-50 pointer-events-none z-0"
          style={{ background: HERO_GRADIENT }}
        />
        <button
          onClick={openModal}
          aria-label="Play video"
          className="hero-video-btn block w-full p-0 rounded-[20px] overflow-hidden border border-[rgb(22,23,23)] relative bg-transparent cursor-pointer z-[1] aspect-[1.35]"
        >
          <video
            src="/video/hero.mp4"
            loop muted playsInline autoPlay
            poster="https://framerusercontent.com/images/ZFdqU53lnXYMCFo7mFG7Ri2hI.jpeg"
            className="w-full h-full block object-cover bg-m-800 pointer-events-none"
          />
          <div className="hero-play-overlay absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <svg width="64" height="64" fill="none" viewBox="0 0 80 80">
              <rect width="80" height="80" rx="40" fill="#fff" fillOpacity="0.95"/>
              <path fillRule="evenodd" clipRule="evenodd" d="M31.625 32.066c0-1.782 1.911-2.912 3.474-2.054l14.425 7.935c1.618.89 1.618 3.217 0 4.107L35.1 49.989c-1.563.858-3.474-.271-3.474-2.054l-.001-15.869Z" fill="#0E0F0F"/>
            </svg>
          </div>
        </button>
      </div>

      {/* Lightbox modal with full video */}
      {modalOpen && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-[1000] flex items-center justify-center p-10 cursor-pointer bg-black/85"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[1280px] aspect-video cursor-default"
          >
            <video
              ref={modalVideoRef}
              src="/video/hero-full.webm"
              autoPlay controls playsInline
              className="w-full h-full block rounded-[20px] bg-black"
            />
            <button
              onClick={closeModal}
              aria-label="Close"
              className="absolute -top-11 right-0 w-9 h-9 rounded-full border-none bg-white/15 text-white cursor-pointer text-[20px] leading-none flex items-center justify-center"
            >
              ×
            </button>
          </div>
        </div>
      )}

    </section>
  )
}
