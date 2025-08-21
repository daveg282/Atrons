import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const stats = [
    { value: '16+', label: 'Years of Service', delay: 0.6 },
    { value: '120+', label: 'Community Projects', delay: 0.8 },
    { value: '500+', label: 'Active Members', delay: 1.0 }
  ];

  return (
    <section 
      id="hero" 
      className="relative overflow-hidden min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 px-4 sm:px-6 lg:px-8"
      style={{ zIndex: 10 }}
    >

      <div className="container mx-auto z-10 py-12 xs:py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 relative">
        <motion.div 
          className="max-w-4xl mx-auto text-center px-2 sm:px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* Responsive heading with adjusted margins */}
          <motion.h1 
            className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-bold mb-3 xs:mb-4 sm:mb-5 md:mb-6 text-white"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ 
              textShadow: '0 4px 20px rgba(0,0,0,0.3)',
              lineHeight: 1.2
            }}
          >
            Welcome to the <span className="text-yellow-300 bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">Rotaract Club</span> of Atrons
          </motion.h1>
          
          <motion.p 
            className="text-base xs:text-lg sm:text-xl md:text-2xl mb-4 xs:mb-5 sm:mb-6 md:mb-8 text-blue-100 px-2 max-w-3xl mx-auto"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            Serving the community with passion for over <span className="font-bold text-yellow-300">16 years</span> through meaningful projects and social initiatives
          </motion.p>

          {/* Stats with adjusted spacing */}
          <motion.div 
            className="grid grid-cols-3 gap-2 xs:gap-3 sm:gap-4 md:gap-6 mb-6 xs:mb-7 sm:mb-8 md:mb-10 lg:mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index} 
                className="bg-white/10 backdrop-blur-md p-2 xs:p-3 sm:p-4 md:p-5 rounded-xl border border-white/20 hover:border-yellow-300/30 transition-all duration-300"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: stat.delay,
                  ease: "backOut"
                }}
                whileHover={{ 
                  y: isMobile ? 0 : -5,
                  backgroundColor: 'rgba(255,255,255,0.15)'
                }}
              >
                <p className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold text-yellow-300 mb-1">
                  {stat.value}
                </p>
                <p className="text-xs xs:text-xs sm:text-sm md:text-base text-white/90 tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
          
          {/* Buttons with responsive sizing */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-3 xs:gap-4 justify-center"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <motion.a
              href="/contact"
              className="relative overflow-hidden bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 px-6 xs:px-7 sm:px-8 py-2 xs:py-3 sm:py-4 rounded-full font-bold hover:shadow-xl transition-all duration-300 text-sm xs:text-sm sm:text-base md:text-lg flex items-center justify-center group"
              whileHover={{ 
                scale: isMobile ? 1 : 1.05,
                boxShadow: '0 10px 25px rgba(234, 179, 8, 0.4)'
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">Join Us Today</span>
              <span className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </motion.a>
            
            <motion.a
              href="/about"
              className="relative overflow-hidden bg-transparent border-2 border-white/70 text-white px-6 xs:px-7 sm:px-8 py-2 xs:py-3 sm:py-4 rounded-full font-bold hover:border-white hover:bg-white/10 hover:shadow-lg transition-all duration-300 text-sm xs:text-sm sm:text-base md:text-lg flex items-center justify-center group"
              whileHover={{ 
                scale: isMobile ? 1 : 1.05,
                boxShadow: '0 10px 25px rgba(255, 255, 255, 0.2)'
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">Learn More</span>
              <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </motion.a>
          </motion.div>
          
          {/* Social icons with adjusted spacing */}
          <motion.div 
            className="mt-8 xs:mt-10 sm:mt-12 md:mt-14 lg:mt-16 flex justify-center gap-4 sm:gap-5 md:gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.5 }}
          >
            {/* ... (keep your existing social icons) ... */}
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-4 xs:bottom-5 sm:bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer z-10"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: 1, 
          y: [0, 10, 0]
        }}
        transition={{ 
          duration: 2,
          delay: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="relative">
          <motion.div 
            className="absolute inset-0 rounded-full bg-white/20 animate-ping"
            style={{ 
              width: '40px', 
              height: '40px',
              top: '-10px',
              left: '-10px'
            }}
          />
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-7 w-7 xs:h-8 xs:w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 text-white opacity-90 hover:opacity-100 hover:text-yellow-300 transition-all duration-300" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;