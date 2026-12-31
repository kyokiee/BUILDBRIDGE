import { NavLink, Link } from 'react-router-dom'

function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive
      ? 'text-slate-950 font-semibold border-b-2 border-emerald-700 pb-1'
      : 'text-slate-600 hover:text-slate-950 pb-1'

  return (
    <header className="sticky top-0 z-20 bg-stone-50/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-5 py-3.5 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-md bg-slate-900 text-emerald-300 font-mono text-xs font-bold flex items-center justify-center">
            BB
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            BuildBridge
          </span>
        </Link>

        <nav className="flex items-center gap-6 text-sm">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/login" className={linkClass}>Login</NavLink>
        </nav>

        <Link
          to="/login"
          className="text-xs font-semibold px-3.5 py-2 rounded-md bg-slate-900 text-white hover:bg-slate-800"
        >
          Select Role
        </Link>
      </div>
    </header>
  )
}

export default Navbar