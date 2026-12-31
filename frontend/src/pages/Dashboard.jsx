import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const sections = [
  { key: 'my-problems', label: 'My Problems', count: 2 },
  { key: 'adopted', label: "Problems I've Adopted", count: 1 },
  { key: 'active', label: 'My Active Projects', count: 2 },
  { key: 'pending', label: 'Pending Actions', count: 3 },
  { key: 'activity', label: 'Recent Activity', count: 4 },
  { key: 'progress', label: 'Progress Overview', count: 68 },
]

const problems = [
  {
    title: 'Pharmacy stock-out alerts for rural clinics',
    owner: 'District Health Unit',
    status: 'Under Validation',
    commitment: '2 clinic pilots logged',
  },
  {
    title: 'Automated invoice reconciliation for hardware shops',
    owner: 'Adopted by Dev Pod',
    status: 'In Progress',
    commitment: '1 LOI draft pending',
  },
  {
    title: 'Shared lab slot booking across departments',
    owner: 'Open Brief',
    status: 'Open',
    commitment: 'Awaiting owner sign-off',
  },
]

function Dashboard() {
  const [activeTab, setActiveTab] = useState('my-problems')

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-slate-900">
      <Navbar />
      <main className="flex-1 max-w-6xl w-full mx-auto px-5 py-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-4 h-fit space-y-1">
          <div className="px-3 py-2 text-xs font-mono uppercase text-slate-400">
            Control Centre
          </div>
          {sections.map((sec) => {
            const selected = activeTab === sec.key
            return (
              <button
                key={sec.key}
                type="button"
                onClick={() => setActiveTab(sec.key)}
                className={
                  selected
                    ? 'w-full flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium'
                    : 'w-full flex items-center justify-between px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100 text-sm'
                }
              >
                <span>{sec.label}</span>
                <span className="text-xs font-mono">
                  {sec.key === 'progress' ? `${sec.count}%` : sec.count}
                </span>
              </button>
            )
          })}
        </aside>

        <section className="lg:col-span-9 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Personal Workspace</h1>
              <p className="text-sm text-slate-600 mt-1">
                Active view: <span className="font-semibold text-slate-900">{activeTab}</span> • Statuses: Open, Adopted, Under Validation, In Progress
              </p>
            </div>
            <span className="text-xs font-mono px-3 py-1.5 rounded-md bg-emerald-50 text-emerald-900 border border-emerald-200">
              Commitment Ledger Ready
            </span>
          </div>

          <div className="space-y-3">
            {problems.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div>
                  <h2 className="font-semibold text-slate-900">{item.title}</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    {item.owner} • {item.commitment}
                  </p>
                </div>
                <span className="self-start md:self-center text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-800">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Dashboard