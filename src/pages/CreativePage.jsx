import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Canvas3D from '../components/3d/Canvas3D.jsx'
import RubikCube from '../components/3d/RubikCube.jsx'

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

const GR = 'bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 bg-clip-text text-transparent'

function PortfolioCard({ title, type, description, color }) {
  return (
    <div
      className="rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1"
      style={{
        background: `linear-gradient(135deg, ${color}12 0%, transparent 100%)`,
        border: `1px solid ${color}30`,
      }}
    >
      <span className="text-xs font-bold tracking-[0.3em] uppercase" style={{ color }}>{type}</span>
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <p className="text-sm leading-relaxed text-white/50">{description}</p>
    </div>
  )
}

export default function CreativePage() {
  const navigate = useNavigate()
  const scrollProgress = useScrollProgress()

  return (
    <div className="min-h-screen text-white" style={{ background: '#100016' }}>

      {/* Ambient color blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vh] rounded-full opacity-[0.07]" style={{ background: 'radial-gradient(circle, #ffd60a, transparent 70%)' }} />
        <div className="absolute bottom-[10%] right-[-10%] w-[50vw] h-[50vh] rounded-full opacity-[0.06]" style={{ background: 'radial-gradient(circle, #ef233c, transparent 70%)' }} />
        <div className="absolute top-[40%] left-[10%] w-[40vw] h-[40vh] rounded-full opacity-[0.04]" style={{ background: 'radial-gradient(circle, #4361ee, transparent 70%)' }} />
      </div>

      {/* Fixed 3D cube — right side, large screens only */}
      <div className="fixed right-0 top-0 w-[44vw] h-screen pointer-events-none hidden lg:block" style={{ zIndex: 10 }}>
        <Canvas3D theme="creative" style={{ width: '100%', height: '100%' }}>
          <RubikCube scrollProgress={scrollProgress} />
        </Canvas3D>
      </div>

      {/* Nav */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 backdrop-blur-sm"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.07)', background: 'rgba(16,0,22,0.85)' }}
      >
        <button
          onClick={() => navigate('/')}
          className="text-xs font-medium tracking-widest uppercase text-white/40 hover:text-white transition-colors"
        >
          ← Back
        </button>
        <span className={`text-[10px] font-semibold tracking-[0.35em] uppercase ${GR}`}>
          Marco Ferrari · Creative
        </span>
        <a href="mailto:hello@marcoferrari.dev" className={`text-[10px] font-semibold tracking-[0.3em] uppercase ${GR} opacity-70 hover:opacity-100 transition-opacity`}>
          Contact
        </a>
      </nav>

      {/* Content — left 56% on large screens */}
      <div className="relative z-10 lg:max-w-[56vw]">

        {/* Hero */}
        <Section id="hero" className="pt-36 min-h-screen flex flex-col justify-center gap-10">
          <span className={`text-[10px] font-semibold tracking-[0.35em] uppercase ${GR}`}>
            Creative Collective
          </span>
          <h1 className="text-4xl md:text-5xl xl:text-6xl font-black leading-[1.05] tracking-tight">
            <span className={GR}>Creativity</span>
            <br />
            <span className="text-white">Without Limits</span>
          </h1>
          <p className="text-lg text-white/60 leading-relaxed max-w-lg">
            I work with a crew of young directors, actors, cinematographers, and designers
            building something rare: a creative collective where visual experimentation is
            the norm. We don't make standard music videos — we make boundless visual stories.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="mailto:hello@marcoferrari.dev"
              className="inline-flex items-center justify-center px-8 py-3.5 text-black font-bold text-sm rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_40px_rgba(255,214,10,0.4)] w-fit"
              style={{ background: 'linear-gradient(135deg, #ffd60a, #fb5607)' }}
            >
              Let's Create →
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center px-8 py-3.5 font-semibold text-sm rounded-xl transition-all duration-300 w-fit text-white/60 hover:text-white"
              style={{ border: '1px solid rgba(255,255,255,0.15)' }}
            >
              View Work
            </a>
          </div>
        </Section>

        {/* What I Do */}
        <Section id="what-i-do" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex flex-col gap-12">
            <div>
              <span className={`text-[10px] font-semibold tracking-[0.35em] uppercase ${GR}`}>What We Do</span>
              <h2 className="mt-3 text-3xl font-black text-white leading-tight">
                Visual Experimentation<br />Is the Norm
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8 text-sm leading-relaxed text-white/55">
              <p>
                We don't make standard music videos. We make boundless visual stories — where a band's
                music becomes the excuse to explore narrative worlds, symbolism, and visual languages
                defining current trends. Every project is a laboratory: locations, filming techniques,
                color grading, effects — all designed to surprise.
              </p>
              <p>
                Our clients have been mainly bands and music artists, but brands and small companies
                are arriving too — ones who understand that video isn't a marketing asset, it's an
                experience. Our next step: evolving into a communication agency run by young people.
                Not just video — complete brand ecosystems.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-5 pt-2">
              {[
                { label: 'Gen Z Native', desc: "We don't study the culture — we are the culture", color: '#ffd60a' },
                { label: 'Experimental', desc: 'Every project is a visual laboratory', color: '#ef233c' },
                { label: 'Collective', desc: 'Directors, actors, cinematographers, designers', color: '#4361ee' },
              ].map(({ label, desc, color }) => (
                <div key={label} className="flex flex-col gap-2 pt-5" style={{ borderTop: `2px solid ${color}50` }}>
                  <span className="text-sm font-bold" style={{ color }}>{label}</span>
                  <span className="text-xs leading-relaxed text-white/35">{desc}</span>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* About */}
        <Section id="about" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}>
          <div className="flex flex-col gap-10">
            <div>
              <span className={`text-[10px] font-semibold tracking-[0.35em] uppercase ${GR}`}>About</span>
              <h2 className="mt-3 text-3xl font-black text-white">Hi, I'm Marco.</h2>
            </div>
            <p className="text-sm leading-relaxed max-w-lg text-white/55">
              I've always been a tinkerer. I take something, want to understand how it works,
              how to use it, how to make it better. I started in tech, but creativity was always
              the other half. Now both live together — in me, and in every project I touch.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { v: '6–7', l: 'Creative Clients', c: '#ffd60a' },
                { v: '2+', l: 'Years Active', c: '#ef233c' },
                { v: 'Bands', l: 'Primary Clients', c: '#4361ee' },
                { v: 'Growing', l: 'Into Agency', c: '#06d6a0' },
              ].map(({ v, l, c }) => (
                <div key={l} className="flex flex-col gap-1 pl-4" style={{ borderLeft: `2px solid ${c}60` }}>
                  <span className="text-2xl font-black text-white">{v}</span>
                  <span className="text-[10px] uppercase tracking-widest text-white/30">{l}</span>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Portfolio */}
        <Section id="portfolio" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex flex-col gap-10">
            <div>
              <span className={`text-[10px] font-semibold tracking-[0.35em] uppercase ${GR}`}>Portfolio</span>
              <h2 className="mt-3 text-3xl font-black text-white">Our Work</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              <PortfolioCard
                title="Band Videoclips"
                type="Music Video"
                description="Experimental visual stories where music becomes the narrative canvas. Locations, color grading, effects — designed to surprise."
                color="#ef233c"
              />
              <PortfolioCard
                title="Brand Content"
                type="Brand"
                description="For brands that understand video isn't a marketing asset — it's an experience. Visual identities that resonate."
                color="#ffd60a"
              />
              <PortfolioCard
                title="SMB Storytelling"
                type="Storytelling"
                description="Small businesses with big stories. We bring the same experimental energy that defines our videoclips."
                color="#4361ee"
              />
            </div>
            <p className="text-xs tracking-widest uppercase text-white/20">More projects coming soon →</p>
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}>
          <div className="flex flex-col gap-8 max-w-md">
            <div>
              <span className={`text-[10px] font-semibold tracking-[0.35em] uppercase ${GR}`}>Contact</span>
              <h2 className="mt-3 text-3xl font-black text-white">Let's Make<br />Something Wild</h2>
              <p className="mt-4 text-sm leading-relaxed text-white/50">
                Got a project? A band? A brand? An idea that needs visual life?
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:hello@marcoferrari.dev"
                className="inline-flex items-center justify-center px-7 py-3.5 text-black font-bold text-sm rounded-xl transition-all duration-300 hover:scale-[1.02] w-fit"
                style={{ background: 'linear-gradient(135deg, #ffd60a, #fb5607)' }}
              >
                hello@marcoferrari.dev
              </a>
              <div className="flex gap-5 pt-1">
                <a href="https://linkedin.com" className="text-white/30 hover:text-yellow-400 text-sm transition-colors font-medium">LinkedIn</a>
                <a href="https://instagram.com" className="text-white/30 hover:text-yellow-400 text-sm transition-colors font-medium">Instagram</a>
              </div>
            </div>
          </div>
        </Section>

        {/* Switch to Tech */}
        <section
          className="px-6 md:px-12 lg:px-16 py-16 flex flex-col items-start gap-5"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
        >
          <p className="text-[10px] tracking-widest uppercase text-white/25">Looking for the tech side?</p>
          <button
            onClick={() => navigate('/tech')}
            className="group inline-flex items-center gap-3 px-8 py-4 font-semibold text-sm rounded-full transition-all duration-500 text-white/45 hover:text-blue-300"
            style={{ border: '1px solid rgba(255,255,255,0.1)' }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(147,197,253,0.35)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
            Discover the tech side
          </button>
        </section>

      </div>
    </div>
  )
}
