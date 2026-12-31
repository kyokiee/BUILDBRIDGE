import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-stone-100 border-t border-slate-200 text-slate-600 mt-auto">
      <div className="max-w-6xl mx-auto px-5 py-7 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <div className="font-medium text-slate-900">
          BuildBridge <span className="text-slate-400 font-normal">• Intern ID TBI-26201496</span>
        </div>
        <div className="flex gap-5">
          <Link to="/" className="hover:text-slate-950">Home</Link>
          <Link to="/dashboard" className="hover:text-slate-950">Dashboard</Link>
          <Link to="/about" className="hover:text-slate-950">About</Link>
          <Link to="/login" className="hover:text-slate-950">Login</Link>
        </div>
        <div className="text-xs text-slate-500">
          Problem Ownership • Reality Test • Commitment Record
        </div>
      </div>
    </footer>
  )
}

export default Footer