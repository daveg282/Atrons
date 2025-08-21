import React, { useEffect } from 'react';

const ImpactNumbers = () => {
  // Animation for counting up numbers
  useEffect(() => {
    const counters = document.querySelectorAll('[data-count]');
    const speed = 200;
    
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-count');
      const count = +counter.innerText.replace('+', '');
      const increment = target / speed;

      if (count < target) {
        counter.innerText = Math.ceil(count + increment) + '+';
        setTimeout(() => {
          counter.innerText = target + '+';
        }, speed);
      }
    });
  }, []);

  return (
    <section className="py-16 bg-blue-600 text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Impact in Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm hover:bg-white/20 transition duration-300">
              <div className="text-3xl md:text-4xl font-bold mb-2" data-count="16">0+</div>
              <div className="text-blue-100">Years of Service</div>
            </div>
            <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm hover:bg-white/20 transition duration-300">
              <div className="text-3xl md:text-4xl font-bold mb-2" data-count="700">0+</div>
              <div className="text-blue-100">Projects Completed</div>
            </div>
            <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm hover:bg-white/20 transition duration-300">
              <div className="text-3xl md:text-4xl font-bold mb-2" data-count="4000">0+</div>
              <div className="text-blue-100">Volunteers Engaged</div>
            </div>
            <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm hover:bg-white/20 transition duration-300">
              <div className="text-3xl md:text-4xl font-bold mb-2" data-count="500000">0+</div>
              <div className="text-blue-100">ETB Raised</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactNumbers;