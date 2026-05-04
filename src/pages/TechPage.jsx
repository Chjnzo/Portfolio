import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Canvas3D from '../components/3d/Canvas3D.jsx'
import MirrorCube from '../components/3d/MirrorCube.jsx'

function useScrollProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const handler = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0)
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])
  return progress
}

function Section({ id, children, className = '' }) {
  return (
    <section id={id} className={`px-6 md:px-12 lg:px-16 py-24 ${className}`}>
      {children}
    </section>
  )
}

function StatCard({ value, label }) {
  return (
    <div className="flex flex-col gap-1 border-l-2 border-blue-200 pl-5">
      <span className="text-3xl font-black text-slate-900">{value}</span>
      <span className="text-xs text-slate-400 uppercase tracking-widest">{label}</span>
    </div>
  )
}

function MeridianStep({ number, title, subtitle, description, last = false }) {
  return (
    <div className="flex gap-6">
      <div className="flex flex-col items-center shrink-0">
        <div className="w-9 h-9 rounded-full border-2 border-blue-300 bg-blue-50 flex items-center justify-center text-blue-600 text-xs font-bold">
          {number}
        </div>
        {!last && <div className="w-px flex-1 bg-slate-200 mt-3" />}
      </div>
      <div className={`flex flex-col gap-1.5 ${last ? '' : 'pb-10'}`}>
        <span className="text-[10px] font-semibold text-blue-500 tracking-[0.25em] uppercase">{subtitle}</span>
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed max-w-lg">{description}</p>
      </div>
    </div>
  )
}

export default function TechPage() {
  const navigate = useNavigate()
  const scrollProgress = useScrollProgress()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Fixed 3D cube — right side, large screens only */}
      <div className="fixed right-0 top-0 w-[44vw] h-screen pointer-events-none hidden lg:block z-10">
        <Canvas3D theme="tech" style={{ width: '100%', height: '100%' }}>
          <MirrorCube scrollProgress={scrollProgress} />
        </Canvas3D>
      </div>

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 border-b border-slate-200 bg-white/90 backdrop-blur-sm">
        <button
          onClick={() => navigate('/')}
          className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors tracking-widest uppercase"
        >
          ← Back
        </button>
        <span className="text-xs font-semibold tracking-[0.3em] uppercase text-blue-600">
          Marco Ferrari · Tech
        </span>
        <a
          href="mailto:hello@marcoferrari.dev"
          className="text-xs font-medium text-slate-400 hover:text-blue-600 transition-colors tracking-widest uppercase"
        >
          Contact
        </a>
      </nav>

      {/* Content — left 56% on large screens */}
      <div className="lg:max-w-[56vw]">

        {/* Hero */}
        <Section id="hero" className="pt-36 min-h-screen flex flex-col justify-center gap-10">
          <span className="text-[10px] font-semibold text-blue-500 tracking-[0.35em] uppercase">
            Meridian · The Method
          </span>
          <h1 className="text-4xl md:text-5xl xl:text-6xl font-black leading-[1.08] tracking-tight">
            Transform Your Problems<br />
            <span className="text-slate-400">Into Solutions</span>
          </h1>
          <p className="text-lg text-slate-500 leading-relaxed max-w-lg">
            Your website doesn't convince. Your processes are slow.
            You're interested in AI but don't know where to start.
            I build custom tools that speed up your work and turn chaos into operational order.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="mailto:hello@marcoferrari.dev"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_30px_rgba(37,99,235,0.35)] w-fit"
            >
              Start with Meridian →
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-slate-200 hover:border-blue-300 text-slate-600 hover:text-blue-600 font-semibold text-sm rounded-xl transition-all duration-300 w-fit"
            >
              View Portfolio
            </a>
          </div>
        </Section>

        {/* About */}
        <Section id="about" className="border-t border-slate-200 bg-white">
          <div className="flex flex-col gap-14">
            <div>
              <span className="text-[10px] font-semibold text-blue-500 tracking-[0.35em] uppercase">About</span>
              <h2 className="mt-3 text-3xl font-black text-slate-900">Hi, I'm Marco.</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-10">
              <div className="flex flex-col gap-4 text-slate-500 text-sm leading-relaxed">
                <p>
                  I've always been a tinkerer. I take something, want to understand how it works,
                  how to use it, how to make it better. When a problem comes up, I solve it —
                  even if it means staying up all night figuring it out.
                </p>
                <p>
                  I started building websites for friends and small contacts. Then someone needed
                  an app to manage appointments — I built it. Another needed to track budgets — done.
                  Another needed to automate their agency's processes — boom, custom webapp.
                </p>
                <p>
                  Unusable software. Poorly built databases. Expensive tools that aren't made for you.
                  I build what you actually need — really — for your business.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <StatCard value="2" label="Tech Clients" />
                <StatCard value="6–7" label="Creative Clients" />
                <StatCard value="2 yrs" label="Experience" />
                <StatCard value="10+" label="Projects" />
              </div>
            </div>
          </div>
        </Section>

        {/* Meridian */}
        <Section id="meridian" className="border-t border-slate-200">
          <div className="flex flex-col gap-14">
            <div>
              <span className="text-[10px] font-semibold text-blue-500 tracking-[0.35em] uppercase">The Method</span>
              <h2 className="mt-3 text-3xl font-black text-slate-900">Meridian</h2>
              <p className="mt-4 text-slate-500 text-sm leading-relaxed max-w-lg">
                I don't sell products. I use a method. Every client, every business, every situation
                is different — that's why there's no one-size-fits-all solution.
              </p>
            </div>
            <div>
              <MeridianStep
                number={1}
                title="Analyze — AI Readiness Assessment"
                subtitle="Free · 10–15 min"
                description="An authentic conversation where I discover the true state of your business: slow processes, scattered tools, digital confusion, hidden opportunities. Not a quiz — real consulting. Result: a personalized report with concrete recommendations. Zero setup, zero commitment."
              />
              <MeridianStep
                number={2}
                title="Design — Custom Solution"
                subtitle="Strategy"
                description="Based on what emerges, we define the right strategy: custom webapps, intelligent MCP systems, or consulting & training. Built for your specific case, not a catalog."
              />
              <MeridianStep
                number={3}
                title="Solve — Ongoing Partnership"
                subtitle="Development + Maintenance"
                description="It doesn't end at launch. Initial development + monthly maintenance + evolution together. I stay at your side as you grow."
                last
              />
            </div>
          </div>
        </Section>

        {/* Portfolio */}
        <Section id="portfolio" className="border-t border-slate-200 bg-white">
          <div className="flex flex-col gap-12">
            <div>
              <span className="text-[10px] font-semibold text-blue-500 tracking-[0.35em] uppercase">Portfolio</span>
              <h2 className="mt-3 text-3xl font-black text-slate-900">Case Studies</h2>
            </div>

            <div className="border border-slate-200 rounded-2xl p-7 flex flex-col gap-8 hover:border-blue-200 hover:shadow-[0_4px_24px_rgba(37,99,235,0.08)] transition-all duration-300">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Il Tuo Immobiliare</h3>
                  <span className="text-sm text-blue-500 font-medium">Enterprise Webapp</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {['React', 'Supabase', 'Tailwind', 'Cloudflare'].map(t => (
                    <span key={t} className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-full text-xs text-slate-500 font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-6">
                {[
                  { label: 'Problem', text: 'Real estate agency with scattered processes. No CRM, no shared calendar, no lead management. Tools disconnected from each other.' },
                  { label: 'Solution', text: 'Vetrina site with lead gen + Admin OS with kanban CRM, property wizard, multi-agent calendar, and task management.' },
                  { label: 'Result', text: 'Unified tool for 3 agents. Automated lead gen populates CRM. No double-bookings. Response times dropped significantly.' },
                ].map(({ label, text }) => (
                  <div key={label} className="flex flex-col gap-2">
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">{label}</span>
                    <p className="text-sm text-slate-500 leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-8 pt-4 border-t border-slate-100">
                <div>
                  <div className="text-xl font-black text-slate-900">€2,000</div>
                  <div className="text-xs text-slate-400 mt-0.5">Development</div>
                </div>
                <div>
                  <div className="text-xl font-black text-slate-900">€90/mo</div>
                  <div className="text-xs text-slate-400 mt-0.5">Maintenance</div>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" className="border-t border-slate-200">
          <div className="flex flex-col gap-8 max-w-md">
            <div>
              <span className="text-[10px] font-semibold text-blue-500 tracking-[0.35em] uppercase">Contact</span>
              <h2 className="mt-3 text-3xl font-black text-slate-900">Let's Build Something</h2>
              <p className="mt-4 text-slate-500 text-sm leading-relaxed">
                Start with a free AI Readiness Assessment — 15 minutes that could change how you work.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:hello@marcoferrari.dev"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl transition-all duration-300 hover:scale-[1.02] w-fit"
              >
                hello@marcoferrari.dev
              </a>
              <div className="flex gap-5 pt-1">
                <a href="https://linkedin.com" className="text-slate-400 hover:text-slate-900 text-sm transition-colors font-medium">LinkedIn</a>
                <a href="https://instagram.com" className="text-slate-400 hover:text-slate-900 text-sm transition-colors font-medium">Instagram</a>
              </div>
            </div>
          </div>
        </Section>

        {/* Switch to Creative */}
        <section className="border-t border-slate-200 bg-white px-6 md:px-12 lg:px-16 py-16 flex flex-col items-start gap-5">
          <p className="text-slate-400 text-xs tracking-widest uppercase">Not what you were looking for?</p>
          <button
            onClick={() => navigate('/creative')}
            className="group inline-flex items-center gap-3 px-8 py-4 border-2 border-slate-200 hover:border-yellow-400 text-slate-500 hover:text-yellow-600 font-semibold text-sm rounded-full transition-all duration-500 hover:shadow-[0_0_24px_rgba(250,204,21,0.2)]"
          >
            Discover the creative side
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </section>

      </div>
    </div>
  )
}
