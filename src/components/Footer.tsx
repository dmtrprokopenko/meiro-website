'use client'

import Link from 'next/link'
import Image from 'next/image'

const MeiroLogo = () => (
  <svg width="118" height="32" fill="none" viewBox="0 0 118 32">
    <path d="M69.07 0v5.276h6.118V0H69.07ZM0 9.032v22.48h5.808V18.698c0-.857.207-1.64.621-2.35a4.706 4.706 0 0 1 1.685-1.64 4.766 4.766 0 0 1 2.306-.577c.857 0 1.61.192 2.261.576a3.53 3.53 0 0 1 1.552 1.597c.355.68.532 1.478.532 2.394v12.814h5.809V18.698c0-.857.206-1.64.62-2.35a4.705 4.705 0 0 1 1.685-1.64 4.765 4.765 0 0 1 2.306-.577c.857 0 1.61.192 2.261.576a3.53 3.53 0 0 1 1.552 1.597c.355.68.532 1.478.532 2.394v12.814h5.809v-13.7c0-1.804-.4-3.4-1.197-4.79a8.048 8.048 0 0 0-3.237-3.28c-1.36-.799-2.882-1.198-4.567-1.198-1.744 0-3.267.325-4.567.976-1.271.65-2.276 1.419-3.015 2.306h-.266c-.562-.858-1.42-1.612-2.572-2.262-1.123-.68-2.483-1.02-4.08-1.02a7.733 7.733 0 0 0-3.502.843c-1.123.532-1.951 1.138-2.483 1.818h-.266V9.032H0Z" fill="#fff"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M49.838 32c-2.305 0-4.404-.503-6.296-1.508-1.862-1.034-3.34-2.438-4.434-4.212-1.094-1.803-1.64-3.798-1.64-5.986 0-2.217.546-4.227 1.64-6.03 1.094-1.803 2.587-3.207 4.479-4.212 1.891-1.005 4.02-1.508 6.384-1.508 2.277 0 4.33.488 6.164 1.463 1.862.976 3.325 2.321 4.39 4.035 1.063 1.685 1.595 3.592 1.595 5.72 0 .532-.03 1.005-.088 1.42-.06.413-.118.753-.178 1.019H43.187a6.13 6.13 0 0 0 1.242 2.616 7.367 7.367 0 0 0 2.35 1.774c.946.413 1.936.62 2.97.62 1.36 0 2.484-.221 3.37-.665.917-.443 1.626-.975 2.129-1.596h6.119c-.503 1.212-1.257 2.35-2.262 3.414-.975 1.064-2.246 1.936-3.813 2.616-1.567.68-3.385 1.02-5.454 1.02Zm6.563-13.79a5.232 5.232 0 0 0-1.109-2.438c-.591-.74-1.36-1.33-2.306-1.774-.916-.443-1.92-.665-3.015-.665-1.152 0-2.217.207-3.192.62-.946.415-1.73.991-2.35 1.73a6.225 6.225 0 0 0-1.286 2.527h13.258ZM104.807 32c-2.336 0-4.464-.503-6.385-1.508-1.892-1.005-3.385-2.409-4.479-4.212-1.064-1.803-1.596-3.798-1.596-5.986 0-2.217.532-4.227 1.596-6.03 1.094-1.803 2.587-3.207 4.479-4.212 1.921-1.005 4.049-1.508 6.385-1.508 2.364 0 4.493.503 6.385 1.508 1.891 1.005 3.369 2.409 4.434 4.212 1.093 1.803 1.64 3.813 1.64 6.03 0 2.188-.547 4.183-1.64 5.986-1.065 1.803-2.543 3.207-4.434 4.212C109.3 31.497 107.171 32 104.807 32Zm0-5.232a7.254 7.254 0 0 0 3.369-.798 6.312 6.312 0 0 0 2.439-2.306c.591-.975.887-2.099.887-3.37 0-1.27-.296-2.394-.887-3.37a5.91 5.91 0 0 0-2.439-2.305 7.255 7.255 0 0 0-3.369-.798 7.259 7.259 0 0 0-3.37.798 6.291 6.291 0 0 0-2.439 2.305c-.591.976-.887 2.1-.887 3.37 0 1.271.296 2.395.887 3.37a6.754 6.754 0 0 0 2.439 2.306 7.258 7.258 0 0 0 3.37.798Z" fill="#fff"/>
    <path d="M76.947 31.512h5.809v-7.22h-1.87a3.94 3.94 0 0 0-3.939 3.94v3.28Zm-1.768-1.403v1.403H69.37v-7.22h1.866a3.939 3.939 0 0 1 3.939 3.94v1.877h.004Zm1.768-11.528a3.939 3.939 0 0 0 3.94 3.94h1.869v-7.902l9.09-.178V9.032h-8.202a6.696 6.696 0 0 0-6.697 6.697v2.852Zm-1.768-1.877h-.004v1.877a3.939 3.939 0 0 1-3.94 3.94H69.37v-8.047h-6.837V8.96l12.646-.003v7.747Z" fill="#fff"/>
  </svg>
)

/* Up-arrow for Back to top */
const UpArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path
      d="M 9 14.25 L 9 3.75 M 9 3.75 L 4.5 8.25 M 9 3.75 L 13.5 8.25"
      stroke="rgb(110,113,113)"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const navLinkStyle: React.CSSProperties = {
  fontFamily: '"TT Hoves Regular", sans-serif',
  fontSize: '15px',
  fontWeight: 400,
  lineHeight: '145%',
  color: '#ced1d1',
  textDecoration: 'none',
  display: 'block',
  padding: '4px 0',
}

const navColStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '12px',
  width: '180px',
}

const navHeadingStyle: React.CSSProperties = {
  fontFamily: '"TT Hoves Medium", sans-serif',
  fontSize: '15px',
  fontWeight: 400,
  lineHeight: '1.4em',
  color: '#fff',
  margin: 0,
}

const dividerStyle: React.CSSProperties = {
  width: '100%',
  height: '1px',
  backgroundColor: '#2e3030',
}

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: '#0e0f0f',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '50px 30px 30px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1200px',
          display: 'flex',
          flexDirection: 'column',
          gap: '60px',
        }}
      >
        {/* Top row: Logo+Social / Nav columns */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          {/* Left: Logo + back to top + social icons + email */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '25px',
            }}
          >
            {/* Logo row + back to top */}
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
              <Link href="/" aria-label="Meiro home">
                <MeiroLogo />
              </Link>
              {/* Back to top button */}
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 12px',
                  borderRadius: '1000px',
                  marginLeft: '8px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <span
                  style={{
                    fontFamily: '"TT Hoves Regular", sans-serif',
                    fontSize: '14px',
                    color: '#6e7171',
                  }}
                >
                  Back to top
                </span>
                <UpArrowIcon />
              </button>
            </div>

            {/* Social icons + email */}
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '15px' }}>
              {/* Twitter */}
              <Link
                href="https://twitter.com/MeiroAI"
                target="_blank"
                rel="noopener"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '46px',
                  height: '46px',
                  backgroundColor: '#202222',
                  borderRadius: '14px',
                  textDecoration: 'none',
                  flexShrink: 0,
                }}
              >
                <div style={{ width: '24px', height: '24px', position: 'relative' }}>
                  <Image src="/images/twitter-icon.svg" alt="Twitter" fill style={{ objectFit: 'contain' }} />
                </div>
              </Link>

              {/* LinkedIn */}
              <Link
                href="https://www.linkedin.com/company/meiro"
                target="_blank"
                rel="noopener"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '46px',
                  height: '46px',
                  backgroundColor: '#202222',
                  borderRadius: '14px',
                  textDecoration: 'none',
                  flexShrink: 0,
                }}
              >
                <div style={{ width: '24px', height: '24px', position: 'relative' }}>
                  <Image src="/images/linkedin-icon.svg" alt="LinkedIn" fill style={{ objectFit: 'contain' }} />
                </div>
              </Link>

              {/* Email button */}
              <Link
                href="mailto:hello@meiro.cc"
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: '10px',
                  height: '46px',
                  padding: '0 20px 0 16px',
                  backgroundColor: '#202222',
                  borderRadius: '14px',
                  textDecoration: 'none',
                  flexShrink: 0,
                }}
              >
                <div style={{ width: '24px', height: '24px', position: 'relative' }}>
                  <Image src="/images/email-icon.svg" alt="" fill style={{ objectFit: 'contain' }} />
                </div>
                <span
                  style={{
                    fontFamily: '"TT Hoves Medium", sans-serif',
                    fontSize: '15px',
                    lineHeight: '20px',
                    color: '#f3f4f9',
                    whiteSpace: 'pre',
                  }}
                >
                  hello@meiro.cc
                </span>
              </Link>
            </div>
          </div>

          {/* Right: Nav columns */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'flex-start',
              gap: '60px',
            }}
          >
            {/* Product column */}
            <div style={navColStyle}>
              <div>
                <p style={navHeadingStyle}>Product</p>
                <div style={{ ...dividerStyle, marginTop: '12px' }} />
              </div>
              <Link href="/#features" style={navLinkStyle}>Features</Link>
              <Link href="/pricing" style={navLinkStyle}>Pricing</Link>
              <Link href="/refund" style={navLinkStyle}>Refund Policy</Link>
            </div>

            {/* Use cases column */}
            <div style={navColStyle}>
              <div>
                <p style={navHeadingStyle}>Use cases</p>
                <div style={{ ...dividerStyle, marginTop: '12px' }} />
              </div>
              <Link href="/use-cases/marketing" style={navLinkStyle}>Marketing</Link>
              <Link href="/use-cases/hr" style={navLinkStyle}>HR</Link>
              <Link href="/use-cases/education" style={navLinkStyle}>Education</Link>
              <Link href="/use-cases/creators" style={navLinkStyle}>Content creators</Link>
            </div>

            {/* Resources column */}
            <div style={navColStyle}>
              <div>
                <p style={navHeadingStyle}>Resources</p>
                <div style={{ ...dividerStyle, marginTop: '12px' }} />
              </div>
              <Link href="https://affiliate.meiro.cc" target="_blank" rel="noopener" style={navLinkStyle}>Affiliate Program</Link>
              <Link href="https://updates.meiro.cc/roadmap" target="_blank" rel="noopener" style={navLinkStyle}>Roadmap</Link>
              <Link href="https://updates.meiro.cc/announcements" target="_blank" rel="noopener" style={navLinkStyle}>Changelog</Link>
              <Link href="https://help.meiro.cc/" target="_blank" rel="noopener" style={navLinkStyle}>Help Center</Link>
            </div>
          </div>
        </div>

        {/* Legal row */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <p
            style={{
              fontFamily: '"TT Hoves Regular", sans-serif',
              fontSize: '14px',
              lineHeight: '20px',
              color: '#ced1d1',
              margin: 0,
            }}
          >
            &copy; {new Date().getFullYear()} Meiro. All rights reserved
          </p>
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '25px' }}>
            <Link
              href="/privacy"
              target="_blank"
              style={{
                fontFamily: '"TT Hoves Regular", sans-serif',
                fontSize: '14px',
                lineHeight: '20px',
                color: '#ced1d1',
                textDecoration: 'none',
              }}
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-use"
              target="_blank"
              style={{
                fontFamily: '"TT Hoves Regular", sans-serif',
                fontSize: '14px',
                lineHeight: '20px',
                color: '#ced1d1',
                textDecoration: 'none',
              }}
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
