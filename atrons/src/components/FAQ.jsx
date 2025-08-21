import React, { useState } from 'react';

const faqs = [
  { 
    id: 1, 
    question: 'What is Rotaract Club of Atrons?', 
    answer: 'Rotaract Club of Atrons is a youth leadership and community service organization in Ethiopia, chartered in 2008 by Rotary Club of Addis Ababa West. We are part of the global Rotaract network with 9,539 clubs worldwide. For 15+ years, we have implemented projects like medical screenings, autism center support, book donations, and holiday feeding programs.' 
  },
  { 
    id: 2, 
    question: 'What is Rotaract?', 
    answer: 'Rotaract is a Rotary International program founded in 1968 for young adults (18-30). With over 219,397 members globally, it focuses on leadership development and community service through Rotary\'s six areas: Peace/Conflict Resolution, Disease Prevention, Water/Sanitation, Maternal/Child Health, Basic Education, and Economic Development.' 
  },
  { 
    id: 3, 
    question: 'What does your club do?', 
    answer: 'We implement projects aligned with Rotary\'s focus areas. Recent initiatives include: Medical Campaigns (Dec 2023), Prison Visits (Feb 2024), Sanitary Pad Donations (Mar 2024), and Anti-RH Donations (Apr 2024). We also run professional development programs quarterly: Entrepreneurship (Jan-Mar), Leadership (Apr-Jun), Self-Improvement (Jul-Sep), and Self-Presentation (Oct-Dec).' 
  },
  { 
    id: 4, 
    question: 'What are the benefits of joining?', 
    answer: 'Members gain: 1) Leadership training through our structured programs, 2) Networking with 1,000+ partners, 3) Service opportunities (700+ projects completed), 4) Professional growth via skill-building workshops, and 5) International exposure through Rotary\'s global network.' 
  },
  { 
    id: 5, 
    question: 'Why Join Atrons specifically?', 
    answer: 'We offer: 1) 16 years of proven community impact, 2) Mentorship from Rotary professionals, 3) Diverse projects (from medical camps to cultural exchanges), 4) Strong PR reach (968 social media followers, 265 views/post), and 5) A Four-Way Test ethical framework guiding all activities.' 
  },
  { 
    id: 6, 
    question: 'How can I get involved?', 
    answer: 'You can: 1) Attend our events like Buna Tetu Fellowship or Great Run Support, 2) Volunteer for projects, 3) Provide in-kind donations (medical supplies/books), 4) Offer venue support, or 5) Make monetary contributions to sustain our 500,000+ ETB fundraising efforts.' 
  },
];

const FAQ = () => {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">Frequently Asked Questions</h2>
            <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">
              Can't find what you're looking for? <a href="https://t.me/racatronsyellow" className="text-blue-600 hover:underline">Message us</a> on Telegram.
            </p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div 
                key={faq.id} 
                className={`bg-white p-6 rounded-xl shadow-md transition-all duration-300 ${expandedId === faq.id ? 'ring-2 ring-blue-500' : ''}`}
              >
                <div 
                  className="flex justify-between items-center cursor-pointer group"
                  onClick={() => toggleExpand(faq.id)}
                >
                  <h4 className="text-xl font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-200">{faq.question}</h4>
                  <span className={`text-blue-500 text-2xl transition-transform duration-300 ${expandedId === faq.id ? 'rotate-180' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </div>
                {expandedId === faq.id && (
                  <div className="mt-4 text-gray-700 animate-fade-in pl-2 border-l-4 border-blue-200">
                    {faq.answer}
                   
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;