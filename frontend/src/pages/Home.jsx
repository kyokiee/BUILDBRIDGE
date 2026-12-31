import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Card from '../components/Card'
import Footer from '../components/Footer'

const pillars = [
  {
    badge: 'PILLAR 01',
    status: 'Open',
    title: 'Problem Ownership Marketplace',
    description: 'Problems are not just listed—ideators, developers, and organizations can take ownership and track status.',
    meta: 'Who faces it • Why it matters',
    actionLabel: 'View in Dashboard',
  },
  {
    badge: 'PILLAR 02',
    status: 'Under Validation',
    title: 'Reality Test',
    description: 'Solutions are tested against real user and organizational workflows before heavy engineering.',
    meta: 'Field feedback • Milestones',
    actionLabel: 'Inspect Flow',
  },
  {
    badge: 'PILLAR 03',
    status: 'In Progress',
    title: 'Customer Commitment Record',
    description: 'Evidence of customer interest and commitment is logged so investors can verify real traction.',
    meta: 'Pilot letters • Sign-offs',
    actionLabel: 'See Workspace',
  },
]

function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-slate-900 overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <Hero
          title="Every problem deserves a team that can solve it."
          subtitle="BuildBridge is a workspace where problem owners and builders scope real-world issues, run reality tests, and record customer commitment."
          primaryLabel="Explore Problems"
          primaryTo="/dashboard"
          secondaryLabel="Get Started"
          secondaryTo="/login"
        />

        <section className="max-w-6xl mx-auto px-5 py-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-emerald-800">
                Featured Real-World Problems
              </p>
              <h2 className="text-2xl font-bold text-slate-900">
                What Makes BuildBridge Different
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              Structured around ownership and proof—not vanity scores.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((item) => (
              <Card key={item.badge} {...item} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Home