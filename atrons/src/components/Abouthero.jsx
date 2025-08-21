import React from 'react';
import AboutA from '../assets/Aa.jpeg'
const AboutHero = () => {
  return (
    <section className="relative py-32 bg-gradient-to-r from-blue-700 via-blue-800 to-blue-900 text-white overflow-hidden animate-gradient-x">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/diagonal-striped-brick.png')]"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-down">
            About <span className="text-yellow-300">Rotaract Club</span> of Atrons
          </h1>
          <p className="text-xl text-blue-100 mb-8 animate-fade-in-up delay-100">
            Empowering young leaders to create positive change through service and collaboration
          </p>
          <div className="flex justify-center animate-fade-in-up delay-200">
            <div className="relative w-full max-w-3xl rounded-lg shadow-2xl overflow-hidden group">
              <img 
                src={AboutA} 
                alt="Rotaract members volunteering" 
                className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-lg font-semibold bg-black/50 px-4 py-2 rounded-full">
                  Coffee Time Picture With Members
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scrolling arrow indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default AboutHero;