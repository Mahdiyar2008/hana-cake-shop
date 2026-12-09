import { useState } from 'react'
import './App.css'
import Header from './components/layout/Header'
import Navbar from './components/layout/Navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Header />
      <svg
  className="absolute bottom-0 start-0 block h-16 w-full md:h-24"
  viewBox="0 0 1440 120"
  preserveAspectRatio="none"
  aria-hidden="true"
>
  <path
    d="M0,64 C240,120 480,120 720,72 C960,24 1200,24 1440,72 L1440,120 L0,120 Z"
    fill="#3b2219"
  />
</svg>
    </>
  )
}

export default App
