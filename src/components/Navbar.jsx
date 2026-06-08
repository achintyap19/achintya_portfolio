import React, { useState } from 'react'
import { HiMenu, HiX } from "react-icons/hi";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" }
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className='animate-fade-in bg-transparent fixed top-0 left-0 right-0 py-5 z-50'>
      
      <nav className='flex px-6 mx-auto justify-between items-center'>

        {/* Logo */}
        <a
          href="#home"
          className='text-xl font-bold tracking-tighter hover:text-cyan-600 duration-100'
        >
          AP <span className='text-cyan-600'>.</span>
        </a>

        {/* Desktop Navigation */}
        <div className='hidden md:flex items-center gap-1 bg-gray-900 rounded-2xl px-4'>
          <div className='flex gap-4'>
            {navLinks.map((link, index) => {
              return (
                <a
                  href={link.href}
                  key={index}
                  className="
                    relative px-2 py-2
                    text-white/60
                    transition-all
                    duration-300
                    hover:text-cyan-600

                    after:content-['']
                    after:absolute
                    after:left-0
                    after:-bottom-1
                    after:w-0
                    after:h-[2px]
                    after:bg-cyan-600
                    after:transition-all
                    after:duration-300

                    hover:after:w-full
                  "
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>

        {/* Desktop Contact Button */}
        <a
          href="#contact"
          className="
            hidden md:block
            px-4 py-2
            rounded-full
            bg-cyan-600
            text-white
            font-medium
            transition-all
            duration-300
            hover:bg-cyan-700
            hover:scale-95
            hover:shadow-lg
            hover:shadow-cyan-600/30
          "
        >
          Contact Me
        </a>

        {/* Mobile */}
        <button
          className="md:hidden text-cyan-400 text-3xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>

      </nav>

      {/* Mobile Dropdown */}
      <div
        className={`
          md:hidden
          mx-6
          mt-4
          overflow-hidden
          rounded-2xl
          bg-gray-900/95
          backdrop-blur-xl
          border border-cyan-500/10
          transition-all
          duration-300
          ${
            isOpen
              ? "max-h-96 opacity-100 py-4"
              : "max-h-0 opacity-0 py-0 border-transparent"
          }
        `}
      >
        <div className="flex flex-col px-4 gap-4">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="
                text-white/70
                hover:text-cyan-400
                transition-all
                duration-300
              "
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="
              mt-2
              px-4 py-2
              rounded-full
              bg-cyan-600
              text-center
              text-white
              font-medium
              transition-all
              duration-300
              hover:bg-cyan-700
            "
          >
            Contact Me
          </a>
        </div>
      </div>

    </header>
  )
}

export default Navbar