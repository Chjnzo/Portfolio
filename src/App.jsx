import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import EntryPage from './pages/EntryPage.jsx'
import TechPage from './pages/TechPage.jsx'
import CreativePage from './pages/CreativePage.jsx'

function PageWrapper({ children }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 30)
    return () => clearTimeout(t)
  }, [])

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(10px)',
        transition: 'opacity 0.8s ease, transform 0.8s ease',
      }}
    >
      {children}
    </div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <Routes location={location} key={location.pathname}>
      <Route
        path="/"
        element={
          <PageWrapper>
            <EntryPage />
          </PageWrapper>
        }
      />
      <Route
        path="/tech"
        element={
          <PageWrapper>
            <TechPage />
          </PageWrapper>
        }
      />
      <Route
        path="/creative"
        element={
          <PageWrapper>
            <CreativePage />
          </PageWrapper>
        }
      />
    </Routes>
  )
}
