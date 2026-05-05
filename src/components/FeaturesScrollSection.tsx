'use client'

import React, { useRef, useState, useEffect } from 'react'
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
  /** Wrapper styles for the inner image (positioning inside the gradient card). */
  imagePosition: React.CSSProperties
  imageObjectFit?: 'cover' | 'contain'
  /** Optional second image overlay (used by Feature 4 Analytics). */
  imageOverlay?: {
    src: string
    top: number
    left: number
    width: number
    height: number
  }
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
    cta: 'Get started',
    ctaHref: 'https://app.meiro.cc/login?utm_source=website&utm_content=slider_button',
    image: '/images/feature-1.webp',
    imageAlt: 'AI-First Builder',
    imageBg: 'radial-gradient(100% 100% at 5.9% 8.5%, rgb(213, 254, 82) 0%, rgb(255, 224, 201) 32.327%, rgb(254, 216, 231) 69.023%, rgb(219, 203, 255) 100%)',
    imagePosition: {
      position: 'absolute',
      top: '50%',
      left: '-8px',
      right: '-125px',
      aspectRatio: '2.41537',
      height: '337px',
      transform: 'translateY(-50%)',
    },
    imageObjectFit: 'cover',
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
    imagePosition: {
      position: 'absolute',
      top: '35px',
      left: '35px',
      right: '-157px',
      bottom: '-62px',
      borderRadius: '16px',
      overflow: 'hidden',
    },
    imageObjectFit: 'cover',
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
    imagePosition: {
      position: 'absolute',
      top: '35px',
      left: '35px',
      right: '-155px',
      bottom: '-62px',
      borderRadius: '16px',
      overflow: 'hidden',
    },
    imageObjectFit: 'cover',
  },
  {
    tag: 'Analytics',
    title: 'Measure success\nwith real-time analytics',
    titleBreak: true,
    desc: 'Delve deeper into our real-time analytics to gain insights about your leads and assess the overall success of your challenge',
    cta: 'Start analyzing',
    ctaHref: 'https://app.meiro.cc/login?utm_source=website&utm_content=slider_button',
    image: '/images/feature-4.webp',
    imageAlt: 'Analytics',
    imageBg: 'radial-gradient(100% 100% at 66.6% 74.7%, rgb(213, 254, 82) 0%, rgb(255, 224, 201) 32.327%, rgb(254, 216, 231) 69.023%, rgb(219, 203, 255) 100%)',
    imagePosition: {
      position: 'absolute',
      top: '35px',
      left: '52px',
      right: '-112px',
      bottom: '-17px',
      borderRadius: '16px',
      overflow: 'hidden',
    },
    imageObjectFit: 'cover',
    imageOverlay: {
      src: '/images/feature-4.svg',
      top: 283,
      left: 25,
      width: 305,
      height: 172,
    },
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
    <section id="features" className="bg-m-900 w-full flex flex-col items-center gap-10">
      {/* Desktop: sticky scroll layout */}
      <div className="hidden lg:flex w-[1280px] max-w-full gap-10 relative">
        {/* Left sticky image panel */}
        <div className="sticky top-0 h-screen flex items-center justify-center w-auto flex-shrink-0 z-[1]">
          <div className="w-[680px] h-[856px] relative flex items-center justify-center overflow-hidden">
            {features.map((feature, i) => (
              <div
                key={i}
                className="absolute inset-0 flex items-center justify-center transition-opacity duration-[400ms] ease-in-out"
                style={{
                  opacity: activeIndex === i ? 1 : 0,
                  pointerEvents: activeIndex === i ? 'auto' : 'none',
                }}
              >
                <div
                  className="w-full aspect-[1.41667] h-[480px] rounded-[32px] overflow-hidden relative"
                  style={{ background: feature.imageBg }}
                >
                  <div style={{ ...feature.imagePosition, zIndex: 1 }}>
                    <Image
                      src={feature.image}
                      alt={feature.imageAlt}
                      fill
                      style={{ objectFit: feature.imageObjectFit ?? 'cover', objectPosition: 'center' }}
                      priority
                    />
                  </div>
                  {feature.imageOverlay && (
                    <div
                      className="absolute z-[2]"
                      style={{
                        top: `${feature.imageOverlay.top}px`,
                        left: `${feature.imageOverlay.left}px`,
                        width: `${feature.imageOverlay.width}px`,
                        height: `${feature.imageOverlay.height}px`,
                      }}
                    >
                      <Image
                        src={feature.imageOverlay.src}
                        alt=""
                        fill
                        style={{ objectFit: 'contain', objectPosition: 'left top' }}
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right scrollable feature descriptions */}
        <div className="flex-1 flex flex-col items-center">
          {features.map((feature, i) => (
            <div
              key={i}
              ref={(el) => { sectionRefs.current[i] = el }}
              id={`feature-${i + 1}`}
              className="flex flex-col justify-center items-start gap-[25px] w-full h-screen px-10 scroll-mt-[90px]"
            >
              <div className="flex flex-col items-start gap-5 w-full">
                {/* Tag + heading block */}
                <div className="flex flex-col items-start gap-3.5 w-full">
                  <h6 className="font-tt-medium text-[17px] leading-[1.4em] text-m-200">
                    {feature.tag}
                  </h6>
                  <h3 className="font-tt-demibold text-[32px] leading-[140%] text-white whitespace-pre-line">
                    {feature.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="font-tt-regular text-[17px] leading-[145%] text-m-100 w-full">
                  {feature.desc}
                </p>
              </div>

              {/* Content tags (for first feature only) */}
              {feature.contentTags && (
                <div className="flex flex-wrap items-center gap-[13px] w-full">
                  {feature.contentTags.map((tag) => (
                    <div
                      key={tag.label}
                      className="flex flex-row items-center gap-2 pl-2.5 pr-3.5 h-10 rounded-xl bg-m-800 cursor-pointer transition-colors duration-150 hover:bg-m-700"
                    >
                      <div className="relative w-5 h-5 flex-shrink-0">
                        <Image src={tag.iconSrc} alt="" fill style={{ objectFit: 'contain' }} />
                      </div>
                      <span className="font-tt-medium text-[15px] leading-[18px] text-white">
                        {tag.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* CTA */}
              <div className="flex flex-col items-start gap-[15px] w-full">
                <div className="flex flex-row items-center gap-5 w-full">
                  <Link
                    href={feature.ctaHref}
                    target="_blank"
                    rel="noopener"
                    className="flex items-center justify-center flex-shrink-0 h-[52px] px-6 rounded-[18px] bg-lime-primary text-m-900 font-tt-medium text-[17px] leading-[125%] whitespace-pre transition-colors duration-150 hover:bg-lime-300"
                  >
                    {feature.cta}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile/tablet: stacked features */}
      <div className="flex lg:hidden px-3 flex-col gap-[60px] w-full pt-10 pb-10">
        {features.map((feature, i) => (
          <div key={i} className="flex flex-col gap-6">
            {/* Image */}
            <div
              className="w-full aspect-[1.41667] rounded-[20px] overflow-hidden relative"
              style={{ background: feature.imageBg }}
            >
              <Image
                src={feature.image}
                alt={feature.imageAlt}
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>

            {/* Tag */}
            <h6 className="font-tt-medium text-[15px] leading-[1.4em] text-m-200">
              {feature.tag}
            </h6>

            {/* Title */}
            <h3 className="font-tt-demibold text-[26px] leading-[140%] text-white whitespace-pre-line">
              {feature.title}
            </h3>

            {/* Desc */}
            <p className="font-tt-regular text-[16px] leading-[145%] text-m-100">
              {feature.desc}
            </p>

            {/* Tags */}
            {feature.contentTags && (
              <div className="flex flex-wrap gap-2.5">
                {feature.contentTags.map((tag, idx) => (
                  <React.Fragment key={tag.label}>
                    {/* Force Video (4th chip) to its own line */}
                    {idx === 3 && <div className="w-full h-0" />}
                    <div className="flex items-center gap-2 pl-2.5 pr-3 h-9 rounded-xl bg-m-800">
                      <div className="relative w-[18px] h-[18px] flex-shrink-0">
                        <Image src={tag.iconSrc} alt="" fill style={{ objectFit: 'contain' }} />
                      </div>
                      <span className="font-tt-medium text-[14px] text-white">
                        {tag.label}
                      </span>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            )}

            {/* CTA */}
            <Link
              href={feature.ctaHref}
              target="_blank"
              rel="noopener"
              className="inline-flex self-start items-center justify-center h-12 px-5 rounded-[18px] bg-lime-primary text-m-900 font-tt-medium text-[15px]"
            >
              {feature.cta}
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}
