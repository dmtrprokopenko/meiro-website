'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const MeiroLogo = () => (
  <svg width="90" height="24" fill="none" viewBox="0 0 118 32" aria-label="Meiro">
    <path d="M69.07 0v5.276h6.118V0H69.07ZM0 9.032v22.48h5.808V18.698c0-.857.207-1.64.621-2.35a4.706 4.706 0 0 1 1.685-1.64 4.766 4.766 0 0 1 2.306-.577c.857 0 1.61.192 2.261.576a3.53 3.53 0 0 1 1.552 1.597c.355.68.532 1.478.532 2.394v12.814h5.809V18.698c0-.857.206-1.64.62-2.35a4.705 4.705 0 0 1 1.685-1.64 4.765 4.765 0 0 1 2.306-.577c.857 0 1.61.192 2.261.576a3.53 3.53 0 0 1 1.552 1.597c.355.68.532 1.478.532 2.394v12.814h5.809v-13.7c0-1.804-.4-3.4-1.197-4.79a8.048 8.048 0 0 0-3.237-3.28c-1.36-.799-2.882-1.198-4.567-1.198-1.744 0-3.267.325-4.567.976-1.271.65-2.276 1.419-3.015 2.306h-.266c-.562-.858-1.42-1.612-2.572-2.262-1.123-.68-2.483-1.02-4.08-1.02a7.733 7.733 0 0 0-3.502.843c-1.123.532-1.951 1.138-2.483 1.818h-.266V9.032H0Z" fill="#fff"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M49.838 32c-2.305 0-4.404-.503-6.296-1.508-1.862-1.034-3.34-2.438-4.434-4.212-1.094-1.803-1.64-3.798-1.64-5.986 0-2.217.546-4.227 1.64-6.03 1.094-1.803 2.587-3.207 4.479-4.212 1.891-1.005 4.02-1.508 6.384-1.508 2.277 0 4.33.488 6.164 1.463 1.862.976 3.325 2.321 4.39 4.035 1.063 1.685 1.595 3.592 1.595 5.72 0 .532-.03 1.005-.088 1.42-.06.413-.118.753-.178 1.019H43.187a6.13 6.13 0 0 0 1.242 2.616 7.367 7.367 0 0 0 2.35 1.774c.946.413 1.936.62 2.97.62 1.36 0 2.484-.221 3.37-.665.917-.443 1.626-.975 2.129-1.596h6.119c-.503 1.212-1.257 2.35-2.262 3.414-.975 1.064-2.246 1.936-3.813 2.616-1.567.68-3.385 1.02-5.454 1.02Zm6.563-13.79a5.232 5.232 0 0 0-1.109-2.438c-.591-.74-1.36-1.33-2.306-1.774-.916-.443-1.92-.665-3.015-.665-1.152 0-2.217.207-3.192.62-.946.415-1.73.991-2.35 1.73a6.225 6.225 0 0 0-1.286 2.527h13.258ZM104.807 32c-2.336 0-4.464-.503-6.385-1.508-1.892-1.005-3.385-2.409-4.479-4.212-1.064-1.803-1.596-3.798-1.596-5.986 0-2.217.532-4.227 1.596-6.03 1.094-1.803 2.587-3.207 4.479-4.212 1.921-1.005 4.049-1.508 6.385-1.508 2.364 0 4.493.503 6.385 1.508 1.891 1.005 3.369 2.409 4.434 4.212 1.093 1.803 1.64 3.813 1.64 6.03 0 2.188-.547 4.183-1.64 5.986-1.065 1.803-2.543 3.207-4.434 4.212C109.3 31.497 107.171 32 104.807 32Zm0-5.232a7.254 7.254 0 0 0 3.369-.798 6.312 6.312 0 0 0 2.439-2.306c.591-.975.887-2.099.887-3.37 0-1.27-.296-2.394-.887-3.37a5.91 5.91 0 0 0-2.439-2.305 7.255 7.255 0 0 0-3.369-.798 7.259 7.259 0 0 0-3.37.798 6.291 6.291 0 0 0-2.439 2.305c-.591.976-.887 2.1-.887 3.37 0 1.271.296 2.395.887 3.37a6.754 6.754 0 0 0 2.439 2.306 7.258 7.258 0 0 0 3.37.798Z" fill="#fff"/>
    <path d="M76.947 31.512h5.809v-7.22h-1.87a3.94 3.94 0 0 0-3.939 3.94v3.28Zm-1.768-1.403v1.403H69.37v-7.22h1.866a3.939 3.939 0 0 1 3.939 3.94v1.877h.004Zm1.768-11.528a3.939 3.939 0 0 0 3.94 3.94h1.869v-7.902l9.09-.178V9.032h-8.202a6.696 6.696 0 0 0-6.697 6.697v2.852Zm-1.768-1.877h-.004v1.877a3.939 3.939 0 0 1-3.94 3.94H69.37v-8.047h-6.837V8.96l12.646-.003v7.747Z" fill="#fff"/>
  </svg>
)

const useCasesLinks = [
  { label: 'Marketing', href: '/use-cases/marketing' },
  { label: 'HR', href: '/use-cases/hr' },
  { label: 'Education', href: '/use-cases/education' },
  { label: 'Content creators', href: '/use-cases/creators' },
]

const resourcesLinks = [
  { label: 'Affiliate Program', href: 'https://affiliate.meiro.cc', external: true },
  { label: 'Roadmap', href: 'https://updates.meiro.cc/roadmap', external: true },
  { label: 'Changelog', href: 'https://updates.meiro.cc/announcements', external: true },
  { label: 'Help Center', href: 'https://help.meiro.cc/', external: true },
]

/* Center-pill nav link (Features, Pricing) */
function NavPillLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-1.5 px-4 py-[11px] rounded-[14px] font-tt-medium text-[15px] leading-5 text-white transition-colors duration-150 hover:bg-white/10"
    >
      {children}
    </Link>
  )
}

/* Dropdown trigger + menu — uses globals.css `.nav-dropdown*` for hover-open behaviour */
function NavDropdown({
  label,
  links,
}: {
  label: string
  links: { label: string; href: string; external?: boolean }[]
}) {
  return (
    <div className="nav-dropdown">
      <div className="nav-dropdown-trigger">
        {label}
        <svg className="nav-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none">
          <path d="m19.5 8.25-7.5 7.5-7.5-7.5" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div className="nav-dropdown-menu">
        <div className="nav-dropdown-panel">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener' : undefined}
              className="nav-dropdown-link"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={[
          'fixed top-0 left-1/2 -translate-x-1/2 z-50 w-full',
          'h-[72px] md:h-[84px]',
          'flex flex-row items-center justify-center',
          'rounded-b-3xl',
          'transition-[background-color,backdrop-filter] duration-300',
          scrolled
            ? 'bg-[rgba(14,15,15,0.95)] backdrop-blur-[12px]'
            : 'bg-m-900',
        ].join(' ')}
      >
        <div className="px-3 md:px-[30px] flex-1 flex flex-row items-center justify-between max-w-[1512px] h-full">
          {/* Logo */}
          <div className="flex items-center z-[1]">
            <Link href="/" className="block flex-shrink-0 w-[90px] h-6">
              <MeiroLogo />
            </Link>
          </div>

          {/* Center nav pill — desktop */}
          <nav className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1] flex-row items-center gap-[5px] p-[5px] rounded-[18px] bg-m-800">
            <NavPillLink href="/#features">Features</NavPillLink>
            <NavDropdown label="Use cases" links={useCasesLinks} />
            <NavDropdown label="Resources" links={resourcesLinks} />
            <NavPillLink href="/pricing">Pricing</NavPillLink>
          </nav>

          {/* Right buttons */}
          <div className="z-[1] flex items-center gap-4">
            <Link
              href="https://app.meiro.cc"
              target="_blank"
              rel="noopener"
              className="hidden md:flex items-center justify-center h-12 px-6 rounded-[18px] font-tt-medium text-[15px] text-white transition-opacity duration-150 hover:opacity-75"
            >
              Login
            </Link>

            <Link
              href="https://app.meiro.cc/login?utm_source=website&utm_content=header_button"
              target="_blank"
              rel="noopener"
              className="hidden md:flex items-center justify-center h-12 px-6 rounded-2xl bg-lime-primary text-m-900 font-tt-medium text-[15px] leading-[125%] whitespace-pre transition-colors duration-150 hover:bg-lime-300"
            >
              Get started
            </Link>

            {/* Burger — mobile only */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex md:hidden w-9 h-9 flex-col items-center justify-center gap-[7px] bg-transparent border-none cursor-pointer rounded-[14px] p-0"
              aria-label="Toggle menu"
            >
              <span
                className="block w-[18px] h-0.5 bg-white rounded-[10px] transition-transform duration-200"
                style={{ transform: mobileOpen ? 'translateY(4.5px) rotate(45deg)' : undefined }}
              />
              <span
                className="block w-[18px] h-0.5 bg-white rounded-[10px] transition-transform duration-200"
                style={{ transform: mobileOpen ? 'translateY(-4.5px) rotate(-45deg)' : undefined }}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed top-[72px] left-0 right-0 bottom-0 z-[49] bg-m-900 p-6 flex flex-col gap-2">
          {[
            { label: 'Features', href: '/#features' },
            { label: 'Use cases', href: '/#use-cases' },
            { label: 'Resources', href: 'https://help.meiro.cc/' },
            { label: 'Pricing', href: '/pricing' },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="font-tt-medium text-[20px] text-white py-4 border-b border-m-600"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-4 flex flex-col gap-3">
            <Link
              href="https://app.meiro.cc"
              target="_blank"
              rel="noopener"
              className="flex items-center justify-center h-12 rounded-[18px] bg-transparent border border-m-600 text-white font-tt-medium text-[15px]"
            >
              Login
            </Link>
            <Link
              href="https://app.meiro.cc/login?utm_source=website&utm_content=header_button"
              target="_blank"
              rel="noopener"
              className="flex items-center justify-center h-12 rounded-2xl bg-lime-primary text-m-900 font-tt-medium text-[15px]"
            >
              Get started
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
