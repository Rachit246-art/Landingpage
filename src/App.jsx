import React, { useEffect, useState } from 'react'
import LandingPage from './pages/LandingPage'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {loading ? <LoadingScreen /> : <LandingPage />}
    </>
  )
}

export default App
