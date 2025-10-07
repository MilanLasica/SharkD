'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Header = ({ className = '' }) => {
  const [menuOpen, setMenuOpen] = useState(false);
 
  const navigationItems = [
    { text: 'ALERTS', href: '/alerts' },
    { text: 'PRICING', href: '/pricing' }
  ];

  return (
    <header className={`absolute top-0 left-0 w-full bg-black z-50 font-poppins ${className}`}>
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="flex justify-between items-center h-20 sm:h-24">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 z-10">
            <Image
              src="/images/img_header_logo.png"
              alt="SportsBet Alert Hub Logo"
              width={221}
              height={61}
              className="h-12 sm:h-14 w-auto"
              priority
            />
          </Link>
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {navigationItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="text-base xl:text-lg font-black text-white hover:text-gray-300 transition-colors duration-200"
              >
                {item.text}
              </Link>
            ))}
          </nav>
          {/* Login, Profile Icon & Mobile Menu Button */}
          <div className="flex items-center gap-3 sm:gap-4 z-10">
            <Link 
              href="/login" 
              className="hidden sm:flex bg-[#F23434] text-white font-black text-sm lg:text-base px-4 lg:px-6 py-2 lg:py-2.5 rounded-full hover:bg-[#d62d2d] transition-colors duration-200"
            >
              LOG IN
            </Link>
            <Link href="/profile" className="flex-shrink-0">
              <Image
                src="/images/img_profile_icon_1.png"
                alt="Profile"
                width={58}
                height={58}
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain hover:scale-105 transition-transform duration-200"
              />
            </Link>
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-white hover:text-gray-300 transition-colors duration-200 focus:outline-none"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Navigation Overlay */}
      <div
        className={`lg:hidden fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMenuOpen(false)}
        style={{ top: '5rem' }}
      />
      {/* Mobile Navigation Menu */}
      <nav
        className={`lg:hidden absolute left-0 right-0 bg-black border-t border-gray-800 transition-all duration-300 ease-in-out overflow-hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col px-4 sm:px-6 py-4">
          {navigationItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-lg font-black text-white hover:text-gray-300 py-4 border-b border-gray-800 last:border-b-0 transition-colors duration-200"
            >
              {item.text}
            </Link>
          ))}
          <Link
            href="/login"
            onClick={() => setMenuOpen(false)}
            className="text-lg font-black text-[#F23434] hover:text-[#d62d2d] py-4 transition-colors duration-200"
          >
            LOG IN
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;