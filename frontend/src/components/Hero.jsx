import { Link } from 'react-router-dom'

function Hero({ title, subtitle, primaryLabel, primaryTo, secondaryLabel, secondaryTo }) {
  return (
    <section className="bg-slate-950 text-stone-100 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-5 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <p className="text-xs font-mono uppercase tracking-wider text-emerald-300">
            Personal Problem &amp; Execution Workspace
          </p>
          <h1 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight leading-tight">
            {title}
          </h1>
          <p className="mt-4 text-slate-300 text-base md:text-lg max-w-2xl">
            {subtitle}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to={primaryTo}
              className="px-5 py-3 rounded-md bg-sky-700 hover:bg-sky-600 text-white text-sm font-semibold"
            >
              {primaryLabel}
            </Link>
            <Link
              to={secondaryTo}
              className="px-5 py-3 rounded-md border border-slate-700 text-slate-200 hover:bg-slate-900 text-sm font-medium"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-3">
            <span className="font-mono text-emerald-300">WORKSPACE SNAPSHOT</span>
            <span>TBI-26201496</span>
          </div>
          <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-white">Cold-Chain Alert Pod</span>
              <span className="text-xs px-2 py-0.5 rounded bg-emerald-950 text-emerald-300">
                Under Validation
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Adopted by 3 builders • 2 reality-test logs • 1 commitment note
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800">
              <div className="font-bold text-white">4</div>
              <div className="text-slate-400">Open Briefs</div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800">
              <div className="font-bold text-emerald-300">2</div>
              <div className="text-slate-400">Reality Tests</div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800">
              <div className="font-bold text-sky-300">1</div>
              <div className="text-slate-400">Proof Record</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero