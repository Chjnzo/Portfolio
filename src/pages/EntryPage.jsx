import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Canvas3D from '../components/3d/Canvas3D.jsx'
import MirrorCube from '../components/3d/MirrorCube.jsx'
import RubikCube from '../components/3d/RubikCube.jsx'

// Base colors for each side (not pitch-black, so the cubes are visible)
const BASE = {
  tech: '#0d1117',
  creative: '#12000f',
}

const HOVER_BG = {
  tech: 'linear-gradient(160deg, #111827 0%, #0d1117 70%)',
  creative: 'linear-gradient(160deg, #1f0020 0%, #12000f 70%)',
}

const GLOW = {
  tech: 'radial-gradient(ellipse at 50% 40%, rgba(96,165,250,0.14) 0%, transparent 65%)',
  creative: 'radial-gradient(ellipse at 50% 40%, rgba(255,214,10,0.16) 0%, rgba(239,35,60,0.10) 45%, transparent 68%)',
}

function SidePanel({ side, label, subtitle, onEnter }) {
  const isTech = side === 'tech'
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="relative flex flex-col w-full md:w-1/2 h-1/2 md:h-full min-h-[50vh] cursor-pointer select-none overflow-hidden transition-[background] duration-700 ease-out"
      style={{ background: hovered ? HOVER_BG[side] : BASE[side] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onEnter}
    >
      {/* Radial glow on hover */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-700"
        style={{ opacity: hovered ? 1 : 0, background: GLOW[side] }}
      />

      {/* 3D canvas — full panel */}
      <div className="absolute inset-0 pointer-events-none">
        <Canvas3D theme={isTech ? 'tech' : 'creative'} style={{ width: '100%', height: '100%' }}>
          {isTech
            ? <MirrorCube hovered={hovered} entry />
            : <RubikCube  hovered={hovered} entry />
          }
        </Canvas3D>
      </div>

      {/* Text — anchored to bottom */}
      <div className="relative z-10 mt-auto flex flex-col items-center text-center gap-3 pb-14 px-8">
        <span
          className="text-[10px] font-semibold tracking-[0.35em] uppercase transition-colors duration-500"
          style={{ color: hovered ? (isTech ? '#93c5fd' : '#fbbf24') : 'rgba(255,255,255,0.3)' }}
        >
          {isTech ? 'Meridian · Tech' : 'Creative Collective'}
        </span>

        <h2
          className="text-4xl md:text-5xl font-black tracking-tight transition-colors duration-500"
          style={{ color: hovered ? '#ffffff' : 'rgba(255,255,255,0.5)' }}
        >
          {label}
        </h2>

        <p
          className="text-sm max-w-[22ch] leading-relaxed transition-colors duration-500"
          style={{ color: hovered ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.25)' }}
        >
          {subtitle}
        </p>

        <span
          className="text-[10px] font-semibold tracking-[0.3em] uppercase flex items-center gap-1.5 transition-all duration-500"
          style={{
            color: isTech ? '#93c5fd' : '#fbbf24',
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(6px)',
          }}
        >
          Enter <span>→</span>
        </span>
      </div>
    </div>
  )
}

export default function EntryPage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col md:flex-row w-screen h-screen overflow-hidden" style={{ background: '#0d1117' }}>
      <SidePanel
        side="tech"
        label="Tech"
        subtitle="Custom webapps, CRM systems & AI-powered automations"
        onEnter={() => navigate('/tech')}
      />

      <div className="hidden md:block w-px shrink-0 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
      <div className="md:hidden h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <SidePanel
        side="creative"
        label="Creative"
        subtitle="Experimental videoclips & visual storytelling"
        onEnter={() => navigate('/creative')}
      />

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/20 text-[10px] tracking-[0.3em] uppercase pointer-events-none select-none">
        marcoferrari.dev
      </div>
    </div>
  )
}
