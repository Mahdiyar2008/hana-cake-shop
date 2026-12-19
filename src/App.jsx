import { useState } from 'react'
import './App.css'
import Header from './components/layout/Header'
import Navbar from './components/layout/Navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='relative'>
      <Navbar />
      <Header />
  <svg
    className="pointer-events-none absolute bottom-0 left-0 block h-16 w-full md:h-24"
    viewBox="0 0 1440 120"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M1440,64 C1200,120 960,120 720,72 C480,24 240,24 0,72 L0,120 L1440,120 Z"
      fill="#3b2219"
    />
  </svg>
    </div>
  )
}

export default App
