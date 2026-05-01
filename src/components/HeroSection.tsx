'use client'

import { useRef, useState, useEffect } from 'react'
import Link from 'next/link'

const StarIcon = ({ size = 38, ariaHidden = false }: { size?: number; ariaHidden?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 37 38" fill="none" style={{ flexShrink: 0 }} aria-hidden={ariaHidden}>
    <path d="M0 .5h37v37H0V.5Z" fill="url(#sg)"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M21.372 9.7a1.42 1.42 0 0 0 1.42 1.418h2.673v2.675a1.42 1.42 0 0 0 1.42 1.418h5.352v6.112h-5.353a1.42 1.42 0 0 0-1.419 1.42v2.673h-2.674a1.42 1.42 0 0 0-1.419 1.42v5.352h-6.111v-5.353a1.42 1.42 0 0 0-1.42-1.419h-2.673v-2.674a1.42 1.42 0 0 0-1.42-1.419H4.397v-6.112H9.75c.783 0 1.418-.635 1.418-1.418v-2.675h2.675c.783 0 1.418-.635 1.418-1.418V4.347h6.112V9.7Zm-3.818 1.375h1.524v1.79a4.64 4.64 0 0 0 4.64 4.64h1.79v1.524h-1.79a4.64 4.64 0 0 0-4.64 4.64v1.79h-1.524v-1.79a4.64 4.64 0 0 0-4.64-4.64h-1.79v-1.524h1.79a4.64 4.64 0 0 0 4.64-4.64v-1.79Z" fill="#0E0F0F"/>
    <defs>
      <linearGradient id="sg" x1="2.498" y1="7.142" x2="67.255" y2="29.151" gradientUnits="userSpaceOnUse">
        <stop stopColor="#D5FE52"/>
        <stop offset="1" stopColor="#82F9D9"/>
      </linearGradient>
    </defs>
  </svg>
)

const DashIcon = ({ width = 92, height = 38, ariaHidden = false }: { width?: number; height?: number; ariaHidden?: boolean }) => (
  <svg width={width} height={height} viewBox="0 0 91 38" fill="none" style={{ flexShrink: 0 }} aria-hidden={ariaHidden}>
    <path d="M0 .5h90.686v37H0V.5Z" fill="url(#dg)"/>
    <path d="M6.006 21.428h70.212v2.495c0 1.985-.506 2.495-2.474 2.495H71.27v4.991h4.948v-2.495c0-1.985.506-2.496 2.474-2.496h2.474v-4.99h4.948v-4.991h-4.948v-4.99h-2.474c-1.968 0-2.474-.511-2.474-2.496V6.456H71.27v4.99h2.474c1.968 0 2.474.51 2.474 2.496v2.495H6.006v4.99Z" fill="#0E0F0F"/>
    <defs>
      <linearGradient id="dg" x1="2.498" y1="7.142" x2="67.255" y2="29.151" gradientUnits="userSpaceOnUse">
        <stop stopColor="#BEE7FF"/>
        <stop offset="1" stopColor="#DBCBFF"/>
      </linearGradient>
    </defs>
  </svg>
)

const CheckIcon = ({ uid }: { uid: string }) => (
  <svg width="22" height="22" fill="none" viewBox="0 0 22 22" style={{ flexShrink: 0 }}>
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
    <section id="hero" style={{ backgroundColor: '#0e0f0f', width: '100%', overflow: 'visible', position: 'relative' }}>

      {/* ── DESKTOP ── sticky text + scroll fade */}
      <div
        className="hidden md:flex"
        style={{
          position: 'sticky',
          top: '174px',
          zIndex: 0,
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '25px',
          width: '100%',
          paddingBottom: '60px',
          opacity: textOpacity,
          willChange: 'opacity',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', width: 'min-content' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', width: '740px', maxWidth: '100vw' }}>
            <h1
              aria-label="Create interactive content in minutes without limits"
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', width: '100%', margin: 0 }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '15px', width: '100%' }}>
                <span style={{ fontFamily: '"TT Hoves DemiBold", sans-serif', fontSize: '50px', fontWeight: 400, lineHeight: '140%', color: '#fff', whiteSpace: 'pre' }}>Create</span>
                <StarIcon ariaHidden />
                <span style={{ fontFamily: '"TT Hoves DemiBold", sans-serif', fontSize: '50px', fontWeight: 400, lineHeight: '140%', color: '#fff', whiteSpace: 'pre' }}>interactive content</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '15px', width: '100%' }}>
                <span style={{ fontFamily: '"TT Hoves DemiBold", sans-serif', fontSize: '50px', fontWeight: 400, lineHeight: '140%', color: '#fff', whiteSpace: 'pre' }}>in minutes</span>
                <DashIcon ariaHidden />
                <span style={{ fontFamily: '"TT Hoves DemiBold", sans-serif', fontSize: '50px', fontWeight: 400, lineHeight: '140%', color: '#fff', whiteSpace: 'pre' }}>without limits</span>
              </div>
            </h1>
            <p style={{ fontFamily: '"TT Hoves Regular", sans-serif', fontSize: '20px', fontWeight: 400, lineHeight: '150%', color: '#fff', textAlign: 'center', width: '620px', maxWidth: '100%' }}>
              Transform your brand&apos;s growth with AI-powered quizzes and tests – drive leads, engage audiences, and boost your brand recognition
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', width: '100%' }}>
            <Link
              href="https://app.meiro.cc/login?utm_source=website&utm_content=hero_block"
              target="_blank" rel="noopener"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#d5fe52', color: '#0e0f0f', borderRadius: '18px', height: '56px', padding: '16px 28px', fontFamily: '"TT Hoves Medium", sans-serif', fontSize: '16px', fontWeight: 400, lineHeight: '125%', whiteSpace: 'pre', textDecoration: 'none', transition: 'background-color 0.15s', flexShrink: 0 }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#c0ef2a')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#d5fe52')}
            >
              Get started – it&apos;s free
            </Link>
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '30px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckIcon uid="chk1" />
                <span style={{ fontFamily: '"TT Hoves Regular", sans-serif', fontSize: '15px', color: '#ced1d1', whiteSpace: 'pre' }}>10-day free trial</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckIcon uid="chk2" />
                <span style={{ fontFamily: '"TT Hoves Regular", sans-serif', fontSize: '15px', color: '#ced1d1', whiteSpace: 'pre' }}>No credit card needed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── MOBILE ── normal flow, no sticky, no animation */}
      <div
        className="flex md:hidden"
        style={{
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
          width: '100%',
          padding: '100px 20px 40px',
        }}
      >
        <h1
          aria-label="Create interactive content in minutes without limits"
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', width: '100%', margin: 0, textAlign: 'center', fontFamily: '"TT Hoves DemiBold", sans-serif', fontSize: '38px', fontWeight: 400, lineHeight: '120%', color: '#fff' }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            Create
            <StarIcon size={32} ariaHidden />
          </span>
          <span>interactive content</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            in minutes
            <DashIcon width={76} height={32} ariaHidden />
          </span>
          <span>without limits</span>
        </h1>

        <p style={{ fontFamily: '"TT Hoves Regular", sans-serif', fontSize: '17px', lineHeight: '150%', color: '#fff', textAlign: 'center', width: '100%' }}>
          Transform your brand&apos;s growth with AI-powered quizzes and tests – drive leads, engage audiences, and boost your brand recognition
        </p>

        <Link
          href="https://app.meiro.cc/login?utm_source=website&utm_content=hero_block"
          target="_blank" rel="noopener"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#d5fe52', color: '#0e0f0f', borderRadius: '16px', height: '52px', padding: '0 24px', fontFamily: '"TT Hoves Medium", sans-serif', fontSize: '16px', textDecoration: 'none', width: '100%' }}
        >
          Get started – it&apos;s free
        </Link>

        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckIcon uid="chk1m" />
            <span style={{ fontFamily: '"TT Hoves Regular", sans-serif', fontSize: '14px', color: '#ced1d1' }}>10-day free trial</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckIcon uid="chk2m" />
            <span style={{ fontFamily: '"TT Hoves Regular", sans-serif', fontSize: '14px', color: '#ced1d1' }}>No credit card needed</span>
          </div>
        </div>
      </div>

      {/* ── VIDEO + GRADIENT (shared, desktop paddingTop handled by sticky offset) ── */}

      {/* Desktop spacer so sticky text has room above video */}
      <div className="hidden md:block" style={{ height: '174px' }} />

      {/* Desktop video */}
      <div
        className="hidden md:block"
        style={{ position: 'relative', width: '100%', height: '675px', zIndex: 1 }}
      >
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '1160px', height: '420px', background: 'linear-gradient(270deg,#dbcbff 0%,#fed8e7 32.9517%,#ffe0c9 60.2672%,#d5fe52 100%)', borderRadius: '180px', filter: 'blur(40px)', opacity: gradientOpacity * 0.8, pointerEvents: 'none', willChange: 'opacity' }} />
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '1200px', maxWidth: '100vw', height: '675px' }}>
          <button
            onClick={openModal}
            aria-label="Play video"
            className="hero-video-btn"
            style={{ width: '100%', height: '100%', borderRadius: '45px', overflow: 'hidden', border: '1px solid rgb(22,23,23)', position: 'relative', padding: 0, background: 'transparent', cursor: 'pointer', display: 'block' }}
          >
            <video ref={videoRef} src="/video/hero.mp4" loop muted playsInline autoPlay poster="https://framerusercontent.com/images/ZFdqU53lnXYMCFo7mFG7Ri2hI.jpeg" style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', objectPosition: '50% 50%', backgroundColor: '#171818', pointerEvents: 'none' }} />
            <div className="hero-play-overlay" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }}>
              <svg width="80" height="80" fill="none" viewBox="0 0 80 80">
                <rect width="80" height="80" rx="40" fill="#fff" fillOpacity="0.95"/>
                <path fillRule="evenodd" clipRule="evenodd" d="M31.625 32.066c0-1.782 1.911-2.912 3.474-2.054l14.425 7.935c1.618.89 1.618 3.217 0 4.107L35.1 49.989c-1.563.858-3.474-.271-3.474-2.054l-.001-15.869Z" fill="#0E0F0F"/>
              </svg>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile video */}
      <div
        className="flex md:hidden"
        style={{ width: '100%', padding: '0 16px 40px', flexDirection: 'column', position: 'relative' }}
      >
        {/* Subtle gradient glow behind card */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '90%',
            height: '60%',
            background: 'linear-gradient(270deg,#dbcbff 0%,#fed8e7 32.9517%,#ffe0c9 60.2672%,#d5fe52 100%)',
            borderRadius: '120px',
            filter: 'blur(60px)',
            opacity: 0.5,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
        <button
          onClick={openModal}
          aria-label="Play video"
          className="hero-video-btn"
          style={{ width: '100%', aspectRatio: '16/10', borderRadius: '20px', overflow: 'hidden', border: '1px solid rgb(22,23,23)', position: 'relative', padding: 0, background: 'transparent', cursor: 'pointer', display: 'block', zIndex: 1 }}
        >
          <video src="/video/hero.mp4" loop muted playsInline autoPlay poster="https://framerusercontent.com/images/ZFdqU53lnXYMCFo7mFG7Ri2hI.jpeg" style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', backgroundColor: '#171818', pointerEvents: 'none' }} />
          <div className="hero-play-overlay" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }}>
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
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.85)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px',
            cursor: 'pointer',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '1200px',
              aspectRatio: '16/9',
              cursor: 'default',
            }}
          >
            <video
              ref={modalVideoRef}
              src="/video/hero-full.webm"
              autoPlay
              controls
              playsInline
              style={{
                width: '100%',
                height: '100%',
                display: 'block',
                borderRadius: '20px',
                backgroundColor: '#000',
              }}
            />
            <button
              onClick={closeModal}
              aria-label="Close"
              style={{
                position: 'absolute',
                top: '-44px',
                right: '0',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: 'rgba(255,255,255,0.15)',
                color: '#fff',
                cursor: 'pointer',
                fontSize: '20px',
                lineHeight: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ×
            </button>
          </div>
        </div>
      )}

    </section>
  )
}
