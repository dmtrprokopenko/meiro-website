'use client'

import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface ContentTag {
  label: string
  iconSrc: string
}

interface Feature {
  tag: string
  title: string
  titleBreak: boolean
  desc: string
  contentTags?: ContentTag[]
  cta: string
  ctaHref: string
  image: string
  imageAlt: string
  imageBg: string
}

const features: Feature[] = [
  {
    tag: 'AI-First Builder',
    title: 'Start with your prompt\nor use existing content',
    titleBreak: true,
    desc: 'Create a test or quiz based on your idea or use your existing content:',
    contentTags: [
      { label: 'Text', iconSrc: '/images/icon-text-tag.svg' },
      { label: 'File', iconSrc: '/images/icon-file-tag.svg' },
      { label: 'Link', iconSrc: '/images/icon-link-tag.svg' },
      { label: 'Video', iconSrc: '/images/icon-video-tag.svg' },
    ],
    cta: 'Start creating',
    ctaHref: 'https://app.meiro.cc/login?utm_source=website&utm_content=slider_button',
    image: '/images/feature-1.webp',
    imageAlt: 'AI-First Builder',
    imageBg: 'radial-gradient(100% 100% at 5.9% 8.5%, rgb(213, 254, 82) 0%, rgb(255, 224, 201) 32.327%, rgb(254, 216, 231) 69.023%, rgb(219, 203, 255) 100%)',
  },
  {
    tag: 'AI Images',
    title: 'Bring your quiz to life\nwith AI images',
    titleBreak: true,
    desc: 'Use our integrated AI image builder to add stunning, high-quality images to your challenge content blocks',
    cta: 'Start creating',
    ctaHref: 'https://app.meiro.cc/login?utm_source=website&utm_content=slider_button',
    image: '/images/feature-2.webp',
    imageAlt: 'AI Images',
    imageBg: 'radial-gradient(100% 100% at 97.6% 16%, rgb(213, 254, 82) 0%, rgb(255, 224, 201) 32.327%, rgb(254, 216, 231) 69.023%, rgb(219, 203, 255) 100%)',
  },
  {
    tag: 'Design',
    title: 'Tailor the content\nto suit your requirements',
    titleBreak: true,
    desc: 'Tweak the blocks, modify the wording, refine the design, and remove Meiro branding to enjoy the complete white-label experience',
    cta: 'Start designing',
    ctaHref: 'https://app.meiro.cc/login?utm_source=website&utm_content=slider_button',
    image: '/images/feature-3.webp',
    imageAlt: 'Design',
    imageBg: 'radial-gradient(100% 100% at -10.7% 100%, rgb(213, 254, 82) 0%, rgb(255, 224, 201) 32.327%, rgb(254, 216, 231) 69.023%, rgb(219, 203, 255) 100%)',
  },
  {
    tag: 'Analytics',
    title: 'Measure success\nwith real-time analytics',
    titleBreak: true,
    desc: 'Delve deeper into our real-time analytics to gain insights about your leads and assess the overall success of your challenge',
    cta: 'Start analyzing',
    ctaHref: 'https://app.meiro.cc/login?utm_source=website&utm_content=slider_button',
    image: '/images/feature-4.jpg',
    imageAlt: 'Analytics',
    imageBg: 'radial-gradient(100% 100% at 66.6% 74.7%, rgb(213, 254, 82) 0%, rgb(255, 224, 201) 32.327%, rgb(254, 216, 231) 69.023%, rgb(219, 203, 255) 100%)',
  },
]

export default function FeaturesScrollSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    sectionRefs.current.forEach((ref, index) => {
      if (!ref) return
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(index)
            }
          })
        },
        { threshold: 0.5, rootMargin: '0px 0px -20% 0px' }
      )
      observer.observe(ref)
      observers.push(observer)
    })

    return () => {
      observers.forEach((obs) => obs.disconnect())
    }
  }, [])

  return (
    <section
      id="features"
      style={{
        backgroundColor: '#0e0f0f',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '40px',
      }}
    >
      {/* Desktop: sticky scroll layout */}
      <div
        className="hidden md:flex"
        style={{
          width: '1200px',
          maxWidth: '100%',
          gap: '40px',
          position: 'relative',
        }}
      >
        {/* Left sticky image panel */}
        <div
          style={{
            position: 'sticky',
            top: '0',
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 'auto',
            flexShrink: 0,
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: '680px',
              height: '856px',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            {features.map((feature, i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'opacity 0.4s ease',
                  opacity: activeIndex === i ? 1 : 0,
                  pointerEvents: activeIndex === i ? 'auto' : 'none',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '1.41667',
                    height: '480px',
                    background: feature.imageBg,
                    borderRadius: '32px',
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '-8px',
                      right: '-125px',
                      aspectRatio: '2.41537',
                      height: '337px',
                      zIndex: 1,
                      transform: 'translateY(-50%)',
                      overflow: 'visible',
                    }}
                  >
                    <Image
                      src={feature.image}
                      alt={feature.imageAlt}
                      fill
                      style={{ objectFit: 'cover', objectPosition: 'center' }}
                      priority
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right scrollable feature descriptions */}
        <div
          style={{
            flex: '1 0 0',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0',
          }}
        >
          {features.map((feature, i) => (
            <div
              key={i}
              ref={(el) => { sectionRefs.current[i] = el }}
              id={`feature-${i + 1}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'flex-start',
                gap: '25px',
                width: '100%',
                height: '100vh',
                padding: '0 40px',
                scrollMarginTop: '90px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: '20px',
                  width: '100%',
                }}
              >
                {/* Tag + heading block */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '14px',
                    width: '100%',
                  }}
                >
                  {/* Tag */}
                  <h6
                    style={{
                      fontFamily: '"TT Hoves Medium", sans-serif',
                      fontSize: '17px',
                      fontWeight: 400,
                      lineHeight: '1.4em',
                      color: '#808484',
                    }}
                  >
                    {feature.tag}
                  </h6>
                  {/* Title */}
                  <h3
                    style={{
                      fontFamily: '"TT Hoves DemiBold", sans-serif',
                      fontSize: '32px',
                      fontWeight: 400,
                      lineHeight: '140%',
                      color: '#fff',
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {feature.title}
                  </h3>
                </div>

                {/* Description */}
                <p
                  style={{
                    fontFamily: '"TT Hoves Regular", sans-serif',
                    fontSize: '17px',
                    fontWeight: 400,
                    lineHeight: '145%',
                    color: '#ced1d1',
                    width: '100%',
                  }}
                >
                  {feature.desc}
                </p>
              </div>

              {/* Content tags (for first feature only) */}
              {feature.contentTags && (
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: '13px',
                    width: '100%',
                  }}
                >
                  {feature.contentTags.map((tag) => (
                    <div
                      key={tag.label}
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: '8px',
                        backgroundColor: '#171818',
                        borderRadius: '12px',
                        padding: '0 14px 0 10px',
                        height: '40px',
                        cursor: 'pointer',
                        transition: 'background-color 0.15s',
                      }}
                      onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.backgroundColor = '#202222')}
                      onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.backgroundColor = '#171818')}
                    >
                      <div style={{ width: '20px', height: '20px', position: 'relative', flexShrink: 0 }}>
                        <Image src={tag.iconSrc} alt="" fill style={{ objectFit: 'contain' }} />
                      </div>
                      <span
                        style={{
                          fontFamily: '"TT Hoves Medium", sans-serif',
                          fontSize: '15px',
                          fontWeight: 400,
                          lineHeight: '18px',
                          color: '#fff',
                        }}
                      >
                        {tag.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* CTA buttons row */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: '15px',
                  width: '100%',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: '20px',
                    width: '100%',
                  }}
                >
                  <Link
                    href={feature.ctaHref}
                    target="_blank"
                    rel="noopener"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: '#d5fe52',
                      color: '#0e0f0f',
                      borderRadius: '18px',
                      height: '52px',
                      padding: '16px 24px',
                      fontFamily: '"TT Hoves Medium", sans-serif',
                      fontSize: '16px',
                      fontWeight: 400,
                      lineHeight: '125%',
                      textDecoration: 'none',
                      whiteSpace: 'pre',
                      transition: 'background-color 0.15s',
                      flexShrink: 0,
                    }}
                    onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#c0ef2a')}
                    onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#d5fe52')}
                  >
                    {feature.cta}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: stacked features */}
      <div
        className="flex md:hidden"
        style={{
          flexDirection: 'column',
          gap: '60px',
          width: '100%',
          padding: '40px 20px',
        }}
      >
        {features.map((feature, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            {/* Image */}
            <div
              style={{
                width: '100%',
                aspectRatio: '1.41667',
                background: feature.imageBg,
                borderRadius: '20px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <Image
                src={feature.image}
                alt={feature.imageAlt}
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>

            {/* Tag */}
            <h6
              style={{
                fontFamily: '"TT Hoves Medium", sans-serif',
                fontSize: '15px',
                fontWeight: 400,
                lineHeight: '1.4em',
                color: '#808484',
              }}
            >
              {feature.tag}
            </h6>

            {/* Title */}
            <h3
              style={{
                fontFamily: '"TT Hoves DemiBold", sans-serif',
                fontSize: '26px',
                fontWeight: 400,
                lineHeight: '140%',
                color: '#fff',
                whiteSpace: 'pre-line',
              }}
            >
              {feature.title}
            </h3>

            {/* Desc */}
            <p
              style={{
                fontFamily: '"TT Hoves Regular", sans-serif',
                fontSize: '16px',
                fontWeight: 400,
                lineHeight: '145%',
                color: '#ced1d1',
              }}
            >
              {feature.desc}
            </p>

            {/* Tags */}
            {feature.contentTags && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {feature.contentTags.map((tag) => (
                  <div
                    key={tag.label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor: '#171818',
                      borderRadius: '12px',
                      padding: '0 12px 0 10px',
                      height: '36px',
                    }}
                  >
                    <div style={{ width: '18px', height: '18px', position: 'relative', flexShrink: 0 }}>
                      <Image src={tag.iconSrc} alt="" fill style={{ objectFit: 'contain' }} />
                    </div>
                    <span style={{ fontFamily: '"TT Hoves Medium", sans-serif', fontSize: '14px', color: '#fff' }}>
                      {tag.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* CTA */}
            <Link
              href={feature.ctaHref}
              target="_blank"
              rel="noopener"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#d5fe52',
                color: '#0e0f0f',
                borderRadius: '18px',
                height: '48px',
                padding: '0 20px',
                fontFamily: '"TT Hoves Medium", sans-serif',
                fontSize: '15px',
                textDecoration: 'none',
                alignSelf: 'flex-start',
              }}
            >
              {feature.cta}
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}
