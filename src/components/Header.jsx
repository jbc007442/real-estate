import React, { useState, useEffect } from 'react'
import { Menu, X, Phone, Mail } from 'lucide-react'
import etr from "../assets/ETR.png"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* Top Bar */}
      <div className="bg-slate-900 text-white py-2 px-4 hidden lg:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-amber-400" />
              <span>+91 97110 22100</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-amber-400" />
              <span>support@etrdevelopers.in</span>
            </div>
          </div>
          <div className="text-amber-400 font-medium">
            Affordable plots in gurugram • Get consultation 
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-xl shadow-2xl border-b border-gray-200/50' 
          : 'bg-white shadow-lg'
      }`}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center space-x-3 group">
            <div className="">
              <div className="w-12 h-12">
                <img src={etr} alt="Logo" className="w-16 h-16 object-cover" />
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a 
              href="/" 
              className="relative group py-2 px-1 text-gray-700 hover:text-amber-600 transition-colors duration-300 font-medium"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-yellow-500 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a 
              href="/about" 
              className="relative group py-2 px-1 text-gray-700 hover:text-amber-600 transition-colors duration-300 font-medium"
            >
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-yellow-500 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a 
              href="/project" 
              className="relative group py-2 px-1 text-gray-700 hover:text-amber-600 transition-colors duration-300 font-medium"
            >
              Project
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-yellow-500 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a 
              href="/contact" 
              className="relative group py-2 px-1 text-gray-700 hover:text-amber-600 transition-colors duration-300 font-medium"
            >
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-yellow-500 group-hover:w-full transition-all duration-300"></span>
            </a>
          </nav>

          {/* CTA Button & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <a
              href="/contact"
              className="hidden md:block bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-black px-6 py-2.5 rounded-full font-semibold hover:from-amber-400 hover:via-yellow-400 hover:to-amber-500 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-amber-500/25"
            >
              Book Consultation
            </a>
            
            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors duration-300"
              onClick={toggleMenu}
            >
              {isOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Overlay */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white/98 backdrop-blur-xl border-b border-gray-200 shadow-2xl">
            <div className="px-4 py-6 space-y-1">
              <a 
                href="/" 
                onClick={toggleMenu} 
                className="block py-3 px-4 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all duration-300 font-medium"
              >
                Home
              </a>
              <a 
                href="/about" 
                onClick={toggleMenu} 
                className="block py-3 px-4 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all duration-300 font-medium"
              >
                About
              </a>
              <a 
                href="/project" 
                onClick={toggleMenu} 
                className="block py-3 px-4 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all duration-300 font-medium"
              >
                Portfolio
              </a>
              <a 
                href="/contact" 
                onClick={toggleMenu} 
                className="block py-3 px-4 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all duration-300 font-medium"
              >
                Contact
              </a>
              
              {/* Mobile CTA */}
              <div className="pt-4 mt-4 border-t border-gray-200">
                <a
                  href="/contact"
                  onClick={toggleMenu}
                  className="block w-full bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-black text-center px-6 py-3 rounded-xl font-semibold hover:from-amber-400 hover:via-yellow-400 hover:to-amber-500 transition-all duration-300 shadow-lg"
                >
                  Book Consultation
                </a>
              </div>

              {/* Mobile Contact Info */}
              <div className="pt-4 space-y-3 text-sm text-gray-600">
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-amber-500" />
                  <span>+91 11 4567 8900</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-amber-500" />
                  <span>concierge@dreamhomes.luxury</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  )
}

export default Header