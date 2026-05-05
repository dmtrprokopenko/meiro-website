import React from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export function LegalSection({
  heading,
  children,
}: {
  heading?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2.5">
      {heading && (
        <h2 className="font-tt-demibold text-[20px] leading-[130%] text-white m-0">
          {heading}
        </h2>
      )}
      {children}
    </div>
  )
}

export function P({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-tt-regular text-[18px] leading-[150%] text-m-100 m-0">
      {children}
    </p>
  )
}

export function A({ href, children }: { href: string; children: React.ReactNode }) {
  const isEmail = href.startsWith('mailto:')
  return (
    <a
      href={href}
      target={isEmail ? undefined : '_blank'}
      rel={isEmail ? undefined : 'noopener noreferrer'}
      className="text-lime-primary underline underline-offset-[3px]"
    >
      {children}
    </a>
  )
}

export default function LegalPageLayout({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <>
      <Header />
      <main className="bg-m-900 pt-[150px] pb-[150px]">
        <div className="px-3 md:px-6 max-w-[760px] mx-auto">
          <h1 className="font-tt-demibold text-[36px] leading-[140%] text-white mt-0 mb-10 mx-0 md:text-[50px]">
            {title}
          </h1>
          <div className="flex flex-col gap-6">
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
