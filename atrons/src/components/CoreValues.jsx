import React, { useState } from 'react';

const CoreValues = () => {
  const [activeTab, setActiveTab] = useState('mission');

  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">Our Guiding Principles</h2>
            <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              The Four-Way Test that guides all our decisions and actions at Rotaract Atrons
            </p>
          </div>
          
          {/* Tab navigation */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex rounded-lg bg-white shadow-md overflow-hidden">
              <button
                onClick={() => setActiveTab('mission')}
                className={`px-6 py-3 font-medium ${activeTab === 'mission' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                Mission
              </button>
              <button
                onClick={() => setActiveTab('vision')}
                className={`px-6 py-3 font-medium ${activeTab === 'vision' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                Vision
              </button>
              <button
                onClick={() => setActiveTab('values')}
                className={`px-6 py-3 font-medium ${activeTab === 'values' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                The Four-Way Test
              </button>
            </div>
          </div>
          
          {/* Tab content */}
          <div className="bg-white rounded-xl shadow-xl overflow-hidden">
            <div className="p-8 md:p-12">
              {activeTab === 'mission' && (
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="w-full md:w-1/3 flex justify-center">
                    <div className="w-48 h-48 bg-blue-100 rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    </div>
                  </div>
                  <div className="w-full md:w-2/3">
                    <h3 className="text-2xl font-bold text-blue-600 mb-4">Our Mission</h3>
                    <p className="text-gray-700 text-lg mb-6">
                      To develop young adults as leaders in their communities and workplaces through service projects that address critical needs, aligned with Rotary's areas of focus.
                    </p>
                    <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                      <p className="text-blue-700 italic">
                        "We empower youth to serve while building leadership skills and international understanding."
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === 'vision' && (
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="w-full md:w-1/3 flex justify-center">
                    <div className="w-48 h-48 bg-yellow-100 rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                  </div>
                  <div className="w-full md:w-2/3">
                    <h3 className="text-2xl font-bold text-yellow-600 mb-4">Our Vision</h3>
                    <p className="text-gray-700 text-lg mb-6">
                      A world where young leaders create sustainable change through service, bringing peace and international understanding while addressing critical community needs.
                    </p>
                    <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
                      <p className="text-yellow-700 italic">
                        "Building bridges of goodwill through service that transforms communities and develops leaders."
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === 'values' && (
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="w-full md:w-1/3 flex justify-center">
                    <div className="w-48 h-48 bg-green-100 rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                      </svg>
                    </div>
                  </div>
                  <div className="w-full md:w-2/3">
                    <h3 className="text-2xl font-bold text-green-600 mb-4">The Four-Way Test</h3>
                    <div className="grid grid-cols-1 gap-4">
                      <div className="bg-white p-4 rounded-lg border-l-4 border-blue-500 shadow-sm">
                        <h4 className="font-bold text-blue-600 mb-2">1. Is it the TRUTH?</h4>
                        <p className="text-gray-700">We uphold honesty in all our actions and communications</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border-l-4 border-green-500 shadow-sm">
                        <h4 className="font-bold text-green-600 mb-2">2. Is it FAIR to all concerned?</h4>
                        <p className="text-gray-700">We ensure equity and justice in our service projects</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border-l-4 border-purple-500 shadow-sm">
                        <h4 className="font-bold text-purple-600 mb-2">3. Will it build GOODWILL and BETTER FRIENDSHIPS?</h4>
                        <p className="text-gray-700">We foster relationships that strengthen communities</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border-l-4 border-red-500 shadow-sm">
                        <h4 className="font-bold text-red-600 mb-2">4. Is it BENEFICIAL to all concerned?</h4>
                        <p className="text-gray-700">We create win-win solutions through our initiatives</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreValues;