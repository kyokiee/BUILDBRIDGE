function Card({ badge, status, title, description, meta, actionLabel }) {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded">
            {badge}
          </span>
          {status && (
            <span className="text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
              {status}
            </span>
          )}
        </div>
        <h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">{description}</p>
      </div>

      <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
        <span className="text-slate-500">{meta}</span>
        {actionLabel && (
          <span className="font-semibold text-sky-700">{actionLabel} →</span>
        )}
      </div>
    </article>
  )
}

export default Card