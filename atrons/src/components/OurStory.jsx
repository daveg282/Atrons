import React from 'react';
import A1 from '../assets/A1.jpeg'
import A2 from '../assets/A11.jpeg'
import A3 from '../assets/A3.jpeg'
import A4 from '../assets/A4.jpeg'
import A5 from '../assets/A5.jpeg'
const OurStory = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">Our Rotaract Journey</h2>
            <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Chartered in 2008 by Rotary Club of Addis Ababa West, we've been serving Ethiopia for 15+ years through medical, educational, and humanitarian initiatives aligned with Rotary's areas of focus.
            </p>
          </div>
          
          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 h-full w-1 bg-blue-200 transform -translate-x-1/2"></div>
            
            {/* Timeline items */}
            <div className="space-y-12">
              {/* Item 1 - Left */}
              <div className="relative flex items-center">
                <div className="flex-1 pr-8 text-right">
                  <div className="p-6 bg-white rounded-lg shadow-md">
                    <h3 className="text-xl font-bold text-blue-600 mb-2">Club Establishment</h3>
                    <p className="text-gray-700">Chartered and sponsored by Rotary Club of Addis Ababa West</p>
                  </div>
                </div>
                <div className="flex flex-col items-center mx-auto z-10">
                  <div className="w-12 h-12 flex justify-center items-center bg-blue-600 rounded-full text-white font-bold mb-3">
                    2008
                  </div>
                  <img 
                    src={A1} 
                    alt="Club founding" 
                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                  />
                </div>
                <div className="flex-1 pl-8"></div>
              </div>
              
              {/* Item 2 - Right */}
              <div className="relative flex items-center">
                <div className="flex-1 pr-8"></div>
                <div className="flex flex-col items-center mx-auto z-10">
                  <div className="w-12 h-12 flex justify-center items-center bg-blue-600 rounded-full text-white font-bold mb-3">
                    2010s
                  </div>
                  <img 
                     src={A2} 
                    alt="Medical campaign" 
                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                  />
                </div>
                <div className="flex-1 pl-8 text-left">
                  <div className="p-6 bg-white rounded-lg shadow-md">
                    <h3 className="text-xl font-bold text-blue-600 mb-2">Medical Initiatives</h3>
                    <p className="text-gray-700">Launched medical screening programs for vulnerable communities</p>
                  </div>
                </div>
              </div>
              
              {/* Item 3 - Left */}
              <div className="relative flex items-center">
                <div className="flex-1 pr-8 text-right">
                  <div className="p-6 bg-white rounded-lg shadow-md">
                    <h3 className="text-xl font-bold text-blue-600 mb-2">Education Support</h3>
                    <p className="text-gray-700">Began book donation programs for learning institutions</p>
                  </div>
                </div>
                <div className="flex flex-col items-center mx-auto z-10">
                  <div className="w-12 h-12 flex justify-center items-center bg-blue-600 rounded-full text-white font-bold mb-3">
                    2015
                  </div>
                  <img 
                    src={A3} 
                    alt="Book donation" 
                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                  />
                </div>
                <div className="flex-1 pl-8"></div>
              </div>
              
              {/* Item 4 - Right */}
              <div className="relative flex items-center">
                <div className="flex-1 pr-8"></div>
                <div className="flex flex-col items-center mx-auto z-10">
                  <div className="w-12 h-12 flex justify-center items-center bg-blue-600 rounded-full text-white font-bold mb-3">
                    2018
                  </div>
                  <img 
                    src={A4} 
                    alt="Autism support" 
                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                  />
                </div>
                <div className="flex-1 pl-8 text-left">
                  <div className="p-6 bg-white rounded-lg shadow-md">
                    <h3 className="text-xl font-bold text-blue-600 mb-2">Community Outreach</h3>
                    <p className="text-gray-700">Started supporting Autism Centers and Enredada Association</p>
                  </div>
                </div>
              </div>
              
              {/* Item 5 - Left */}
              <div className="relative flex items-center">
                <div className="flex-1 pr-8 text-right">
                  <div className="p-6 bg-white rounded-lg shadow-md">
                    <h3 className="text-xl font-bold text-blue-600 mb-2">Recent Impact</h3>
                    <p className="text-gray-700">700+ projects completed, 4,000+ volunteers engaged, serving 18-30 aged youth</p>
                  </div>
                </div>
                <div className="flex flex-col items-center mx-auto z-10">
                  <div className="w-12 h-12 flex justify-center items-center bg-blue-600 rounded-full text-white font-bold mb-3">
                    2024
                  </div>
                  <img 
                    src={A5} 
                    alt="Current projects" 
                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                  />
                </div>
                <div className="flex-1 pl-8"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;