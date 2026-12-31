import Navbar from '../components/Navbar'
import Card from '../components/Card'
import Footer from '../components/Footer'

const workspaceItems = [
  {
    badge: 'PROBLEM SPACE',
    status: 'Adopted',
    title: 'Submit & Scope Real Problems',
    description: 'Document who faces the issue, why it matters now, and track ownership from Open to Adopted.',
    meta: 'Edit • Adopt • Validate',
  },
  {
    badge: 'PROJECT WORKSPACE',
    status: 'In Progress',
    title: 'Squads, Skills & Milestones',
    description: 'Once adopted, view team members, required skills, task progress, reality-test notes, and updates.',
    meta: 'Execution • Proof Log',
  },
]

function About() {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-slate-900">
      <Navbar />
      <main className="flex-1 max-w-6xl w-full mx-auto px-5 py-12 space-y-8">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-emerald-800">
            Architecture &amp; Workflow
          </p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">About BuildBridge</h1>
          <p className="mt-2 text-slate-600 max-w-3xl">
            BuildBridge pairs problem ownership with structured execution so teams ship validated solutions backed by customer commitment records.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {workspaceItems.map((item) => (
            <Card key={item.badge} {...item} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default About