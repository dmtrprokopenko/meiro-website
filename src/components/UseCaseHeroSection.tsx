import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const CheckIconGradient = ({ uid }: { uid: string }) => (
  <svg width="20" height="20" fill="none" viewBox="0 0 22 22">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M2.063 11A8.937 8.937 0 0 1 11 2.062 8.937 8.937 0 0 1 19.938 11 8.937 8.937 0 0 1 11 19.938 8.937 8.937 0 0 1 2.062 11Zm12.246-1.663a.687.687 0 1 0-1.118-.8l-2.966 4.153-1.49-1.488a.687.687 0 0 0-.97.971l2.062 2.063a.686.686 0 0 0 1.045-.086l3.437-4.813Z"
      fill={`url(#${uid})`}
    />
    <defs>
      <radialGradient id={uid} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
        gradientTransform="rotate(47.107 -2.872 6.206) scale(21.6179)">
        <stop offset=".015" stopColor="#D5FE52" />
        <stop offset=".302" stopColor="#FFE0C9" />
        <stop offset=".572" stopColor="#FED8E7" />
        <stop offset="1" stopColor="#DBCBFF" />
      </radialGradient>
    </defs>
  </svg>
)

interface UseCaseHeroProps {
  eyebrow: string
  heading: React.ReactNode
  description: string
  ctaHref: string
  ctaText?: string
  image: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
}

export default function UseCaseHeroSection({
  eyebrow,
  heading,
  description,
  ctaHref,
  ctaText = 'Get started – it\'s free',
  image,
  imageAlt,
  imageWidth,
  imageHeight,
}: UseCaseHeroProps) {
  return (
    <section className="px-3 md:px-6 bg-m-900 w-full flex flex-col items-center pt-[160px]">
      <div className="w-[1280px] max-w-full flex flex-col items-center gap-5 text-center">
        {/* Eyebrow */}
        <span className="font-tt-medium text-[17px] leading-[140%] text-lime-primary">
          {eyebrow}
        </span>

        {/* Heading */}
        <h1 className="font-tt-demibold text-[36px] leading-[115%] text-white m-0 max-w-[900px] md:text-[56px]">
          {heading}
        </h1>

        {/* Description */}
        <p className="font-tt-regular text-[16px] leading-[150%] text-m-100 m-0 max-w-[640px] md:text-[20px]">
          {description}
        </p>

        {/* CTA */}
        <div className="flex flex-col items-center gap-5 mt-3">
          <Link
            href={ctaHref}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center justify-center h-[52px] px-8 rounded-2xl bg-lime-primary text-m-900 font-tt-medium text-[17px] transition-colors duration-150 hover:bg-lime-300"
          >
            {ctaText}
          </Link>

          {/* Trust row */}
          <div className="flex flex-row flex-wrap justify-center gap-x-6 gap-y-2">
            {['10-day free trial', 'No credit card needed'].map((text, i) => (
              <div key={i} className="flex items-center gap-[7px]">
                <CheckIconGradient uid={`uch${i}`} />
                <span className="font-tt-regular text-[14px] text-m-100">
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Hero image */}
        <div className="w-full mt-[52px] rounded-3xl overflow-hidden flex flex-col items-center justify-end pt-10 bg-[radial-gradient(100%_100%_at_5.9%_8.5%,#D5FE52_0%,#FFE0C9_32.33%,#FED8E7_69.02%,#DBCBFF_100%)]">
          <Image
            src={image}
            alt={imageAlt}
            width={imageWidth}
            height={imageHeight}
            className="w-[92.5%] h-auto block"
            priority
          />
        </div>
      </div>
    </section>
  )
}
