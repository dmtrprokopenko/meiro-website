import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-m-900 flex flex-col items-center justify-center px-3 md:px-6 text-center">
      <h1 className="font-tt-demibold text-[60px] leading-[140%] text-white m-0">404</h1>
      <p className="font-tt-regular text-[18px] leading-[150%] text-m-100 m-0 mt-2">
        This page doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center h-12 px-6 rounded-2xl bg-lime-primary text-m-900 font-tt-medium text-[15px] transition-colors duration-150 hover:bg-lime-300"
      >
        Back home
      </Link>
    </main>
  )
}
