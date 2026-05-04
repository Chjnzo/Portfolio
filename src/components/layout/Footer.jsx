import { useLocation } from 'react-router-dom'

export default function Footer() {
  const { pathname } = useLocation()
  const isTech = pathname === '/tech'

  return (
    <footer className={`px-6 md:px-12 py-8 border-t text-center text-xs tracking-widest uppercase ${isTech ? 'border-gray-900 text-gray-700 bg-[#0a0a0a]' : 'border-white/5 text-white/20 bg-[#0d0108]'}`}>
      © {new Date().getFullYear()} Marco Ferrari · marcoferrari.dev
    </footer>
  )
}
