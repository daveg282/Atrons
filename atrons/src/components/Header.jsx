import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Squash as Hamburger } from 'hamburger-react'; // Optional: npm install hamburger-react

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/home' },
    { name: 'About', href: '/about' },
    { name: 'Projects', href: '/projects' },
    { name: 'Courses', href: '/courses' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-sm' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.a 
            href="/home"
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
              <span className="text-blue-900 font-bold text-xl">R</span>
            </div>
            <span className={`font-bold text-lg ${
              isScrolled ? 'text-blue-900' : 'text-white'
            }`}>
              Rotaract Atrons
            </span>
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                className={`relative px-3 py-2 font-medium text-sm uppercase tracking-wider ${
                  isScrolled ? 'text-blue-900 hover:text-yellow-500' : 'text-white hover:text-yellow-300'
                } transition-colors`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.3,
                  delay: 0.1 * index
                }}
              >
                {link.name}
                <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-3/4" />
              </motion.a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden z-60">
            <Hamburger 
              toggled={isMobileMenuOpen}
              toggle={setIsMobileMenuOpen}
              color={isScrolled ? '#1E3A8A' : '#FFFFFF'}
              size={24}
            />
          </div>

          {/* Mobile Menu */}
          <motion.div
            className={`fixed top-0 left-0 w-full h-screen bg-blue-900/95 backdrop-blur-lg md:hidden z-40 pt-20 ${
              isMobileMenuOpen ? 'block' : 'hidden'
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: isMobileMenuOpen ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col items-center gap-8 pt-16">
              {navLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="text-2xl text-white font-medium py-2 px-6 hover:text-yellow-300 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                  initial={{ x: 30, opacity: 0 }}
                  animate={{ 
                    x: isMobileMenuOpen ? 0 : 30,
                    opacity: isMobileMenuOpen ? 1 : 0
                  }}
                  transition={{ 
                    duration: 0.3,
                    delay: isMobileMenuOpen ? 0.1 : 0
                  }}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
};

export default Header;