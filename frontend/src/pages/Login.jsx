import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const roles = [
  {
    id: 'ideator',
    title: 'Ideator',
    summary: 'Submit real-world problems, define context, and review reality-test feedback.',
  },
  {
    id: 'developer',
    title: 'Developer',
    summary: 'Adopt scoped problems, form build squads, and ship milestone updates.',
  },
  {
    id: 'organization',
    title: 'Organization',
    summary: 'Verify field constraints, run pilot reality tests, and sign commitment records.',
  },
  {
    id: 'investor',
    title: 'Investor',
    summary: 'Inspect validated problem ownership and customer commitment evidence.',
  },
]

function Login() {
  const [selectedRole, setSelectedRole] = useState('ideator')
  const current = roles.find((r) => r.id === selectedRole)

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-slate-900">
      <Navbar />
      <main className="flex-1 max-w-5xl w-full mx-auto px-5 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-5 bg-slate-950 text-stone-100 rounded-2xl p-7 space-y-4">
          <p className="text-xs font-mono text-emerald-300 uppercase">Step 1 of 2 • Role Setup</p>
          <h1 className="text-2xl font-bold leading-snug">
            Enter BuildBridge with your role workspace.
          </h1>
          <p className="text-sm text-slate-300">
            Your dashboard actions and visible records adapt to how you participate.
          </p>
        </section>

        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-7 space-y-4">
          <h2 className="text-xl font-bold text-slate-900">What best describes you?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {roles.map((role) => {
              const active = role.id === selectedRole
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedRole(role.id)}
                  className={
                    active
                      ? 'text-left p-4 rounded-xl border-2 border-slate-900 bg-slate-50'
                      : 'text-left p-4 rounded-xl border border-slate-200 hover:border-slate-400'
                  }
                >
                  <div className="font-semibold text-slate-900">{role.title}</div>
                  <p className="text-xs text-slate-600 mt-1">{role.summary}</p>
                </button>
              )
            })}
          </div>

          <div className="pt-3 flex items-center justify-between border-t border-slate-100">
            <span className="text-xs text-slate-500">
              Selected: <strong className="text-slate-900">{current?.title}</strong>
            </span>
            <Link
              to="/dashboard"
              className="px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800"
            >
              Continue to Workspace →
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Login