import React from 'react'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Skills from './sections/Skills'

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#020608] text-white">

      {/* Background Layer */}
      <div className="fixed inset-0 z-0">
        <img
          src="/bg.png"
          alt=""
          className="h-full w-full object-cover opacity-30"
        />
      </div>

      {/* Particle Layer */}
      <div className="fixed inset-0 z-[1] pointer-events-none">
        {[...Array(200)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full opacity-40"
            style={{
              backgroundColor: "#20B2A6",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Content Layer */}
      <div className="relative z-10">
        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Contact />
        </main>
      </div>
    </div>
  );
}
export default App