import { useNavigate, useLocation } from 'react-router-dom'

export default function Header() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const isTech = pathname === '/tech'
  const isCreative = pathname === '/creative'

  if (!isTech && !isCreative) return null

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 border-b backdrop-blur-sm ${isTech ? 'border-gray-900/80 bg-[#0a0a0a]/90' : 'border-white/5 bg-[#0d0108]/90'}`}>
      <button
        onClick={() => navigate('/')}
        className={`text-xs font-medium tracking-widest uppercase transition-colors ${isTech ? 'text-gray-500 hover:text-white' : 'text-white/40 hover:text-white'}`}
      >
        ← Home
      </button>
      <span className={`text-xs font-semibold tracking-[0.3em] uppercase ${isTech ? 'text-blue-400' : 'bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent'}`}>
        Marco Ferrari · {isTech ? 'Tech' : 'Creative'}
      </span>
      <a
        href="mailto:hello@marcoferrari.dev"
        className={`text-xs font-medium tracking-widest uppercase transition-colors ${isTech ? 'text-gray-500 hover:text-blue-400' : 'text-white/40 hover:text-yellow-400'}`}
      >
        Contact
      </a>
    </header>
  )
}
