interface StatCard {
  number: string
  heading: string
  body: string
}

interface StatsBenefitsStripProps {
  stats: StatCard[]
}

export default function StatsBenefitsStrip({ stats }: StatsBenefitsStripProps) {
  return (
    <section className="px-3 md:px-6 bg-m-900 w-full flex justify-center pt-20 pb-10">
      <div className="w-[1280px] max-w-full">
        <div className="grid grid-cols-1 gap-y-5 gap-x-[50px] md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.number} className="flex flex-col gap-3">
              <span className="font-tt-medium text-[13px] tracking-[0.04em] text-m-200">
                {stat.number}
              </span>
              <h3 className="font-tt-demibold text-[20px] leading-[130%] text-white m-0">
                {stat.heading}
              </h3>
              <p className="font-tt-regular text-[17px] leading-[140%] text-m-100 m-0">
                {stat.body}
              </p>
              {/* Gradient accent line */}
              <div className="h-[2px] w-full mt-[18px] bg-[linear-gradient(256.937deg,#DBCBFF_0%,#FED8ED_34.375%,#FFE0C9_61.458%,#D5FE52_100%)]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
