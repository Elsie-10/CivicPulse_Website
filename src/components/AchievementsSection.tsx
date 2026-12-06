export function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 lg:py-24 bg-[#0b0e14] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl space-y-3">
          <p className="text-sm font-medium text-blue-400">Achievements &amp; Milestones</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
            Early recognition. Continued momentum.
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Every opportunity to share CivicPulse helps us learn, improve and move closer to better civic infrastructure reporting.
          </p>
        </div>

        <article className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-6 lg:gap-10 items-center rounded-2xl border border-slate-700/80 bg-gradient-to-br from-[#131a27] to-[#0f131c] p-5 sm:p-7 lg:p-9">
          <div className="rounded-xl bg-slate-800/70 p-3 sm:p-4">
            <img
              src="/src/assets/images/Team.jpeg"
              alt="The CivicPulse team presenting their prototype"
              className="w-full h-64 sm:h-80 lg:h-[22rem] object-contain rounded-lg"
            />
          </div>
          <div className="py-2 lg:py-6 flex flex-col items-start gap-5">
            <span className="inline-flex items-center rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1.5 text-xs font-medium tracking-wide text-blue-300">
              Samsung Innovation Campus Cohort
            </span>
            <div className="space-y-4">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                The first steps toward a bigger vision
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                One of CivicPulse’s first recognitions came when we presented as part of the Samsung Innovation Campus Cohort. We had the opportunity to showcase our prototype and share how the platform can help communities report infrastructure challenges and make those issues easier to follow.
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                The response was encouraging: the cohort was happy with the product and the direction we are taking. That support affirmed the value of continuing to develop a practical tool shaped around community needs. We are now building on that early momentum, continuing to improve CivicPulse with guidance from JHUB.
              </p>
            </div>
            <div className="border-l-2 border-blue-400/70 pl-4 text-sm text-slate-400">
              From prototype presentation to continued product development
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
