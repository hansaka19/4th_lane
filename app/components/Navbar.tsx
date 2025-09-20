'use client';

import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md border-b border-neutral-200 shadow-sm' 
        : 'bg-white/80 backdrop-blur-sm border-b border-white/20'
    }`}>
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Left - Logo/Brand */}
          <div className="flex items-center">
            <a href="#" className="text-2xl lg:text-3xl font-light text-neutral-800 hover:text-neutral-600 transition-colors">
              @hasa
            </a>
          </div>
          
          {/* Center - Navigation Links (Desktop) */}
          <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
            <a href="#" className="text-neutral-700 hover:text-neutral-900 transition-colors font-medium tracking-wide relative group">
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neutral-900 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-neutral-700 hover:text-neutral-900 transition-colors font-medium tracking-wide relative group">
              Gallery
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neutral-900 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-neutral-700 hover:text-neutral-900 transition-colors font-medium tracking-wide relative group">
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neutral-900 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-neutral-700 hover:text-neutral-900 transition-colors font-medium tracking-wide relative group">
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neutral-900 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-neutral-700 hover:text-neutral-900 transition-colors font-medium tracking-wide relative group">
              Events
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neutral-900 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>
          
          {/* Right - Utility Icons */}
          <div className="flex items-center space-x-4">
            {/* Search Icon */}
            <button className="p-2 text-neutral-700 hover:text-neutral-900 transition-colors hover:bg-neutral-100 rounded-full">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            
            {/* Cart Icon with Count */}
            <button className="relative p-2 text-neutral-700 hover:text-neutral-900 transition-colors hover:bg-neutral-100 rounded-full">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l-2.5 5M7 13h10m0 0v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
              </svg>
              {/* Cart Count Badge */}
              <span className="absolute -top-1 -right-1 bg-neutral-900 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                2
              </span>
            </button>
            
            {/* User Account Icon (Optional) */}
            <button className="hidden lg:block p-2 text-neutral-700 hover:text-neutral-900 transition-colors hover:bg-neutral-100 rounded-full">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              onClick={toggleMobileMenu}
              className="md:hidden p-2 text-neutral-700 hover:text-neutral-900 transition-colors hover:bg-neutral-100 rounded-full"
            >
              <svg className={`w-6 h-6 transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu Panel */}
      <div className={`md:hidden bg-white border-t border-neutral-200 shadow-lg transition-all duration-300 overflow-hidden ${
        isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col space-y-4">
            <a 
              href="#" 
              className="text-neutral-700 hover:text-neutral-900 transition-colors font-medium py-2 hover:bg-neutral-50 px-4 rounded-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </a>
            <a 
              href="#" 
              className="text-neutral-700 hover:text-neutral-900 transition-colors font-medium py-2 hover:bg-neutral-50 px-4 rounded-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Gallery
            </a>
            <a 
              href="#" 
              className="text-neutral-700 hover:text-neutral-900 transition-colors font-medium py-2 hover:bg-neutral-50 px-4 rounded-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </a>
            <a 
              href="#" 
              className="text-neutral-700 hover:text-neutral-900 transition-colors font-medium py-2 hover:bg-neutral-50 px-4 rounded-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </a>
            <a 
              href="#" 
              className="text-neutral-700 hover:text-neutral-900 transition-colors font-medium py-2 hover:bg-neutral-50 px-4 rounded-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Events
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}