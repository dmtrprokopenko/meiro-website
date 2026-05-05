/* The "Meiro is completely unlimited" banner */

const GradientText = ({ children }: { children: React.ReactNode }) => (
  <span className="bg-clip-text text-transparent bg-[linear-gradient(90deg,#D5FE52_0%,#FFE0C9_35.45%,#FED8E7_71.68%,#DBCBFF_100%)]">
    {children}
  </span>
)

export default function UnlimitedBanner() {
  return (
    <section className="px-3 md:px-6 bg-m-900 w-full flex items-center justify-center">
      <div className="relative overflow-hidden bg-m-800 rounded-[42px] w-[1280px] max-w-full">
        {/* Content row — stacks on mobile, side-by-side on desktop */}
        <div className="relative z-[1] flex flex-col gap-5 px-8 py-10 md:flex-row md:items-center md:gap-[90px]">
          <span className="flex flex-col flex-shrink-0 font-tt-demibold text-[26px] leading-[140%] text-white md:text-[32px]">
            <span>Meiro is completely</span>
            <GradientText>unlimited</GradientText>
          </span>

          <p className="m-0 max-w-[390px] font-tt-regular text-[16px] leading-[150%] text-m-100 md:text-[18px]">
            {`Don't worry about the number of quizzes and tests, questions, views, and the number of completions. Feel free!`}
          </p>
        </div>

        {/* Decorative gradient shape — desktop only */}
        <svg
          width="811"
          height="215"
          viewBox="0 0 811 215"
          fill="none"
          aria-hidden
          className="hidden md:block absolute top-1/2 -right-[491px] -translate-y-1/2 pointer-events-none z-0"
        >
          <path
            d="M148.911 0H811v113.976H192.042c-19.33 0-35 15.67-35 35V215H0V100.694h113.911c19.33 0 35-15.67 35-35V0Z"
            fill="url(#ug)"
          />
          <defs>
            <linearGradient id="ug" x1="-14.5" y1="226" x2="208.031" y2="-103.911" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FED8ED"/>
              <stop offset=".572" stopColor="#FFE0C9"/>
              <stop offset="1" stopColor="#D5FE52"/>
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  )
}
