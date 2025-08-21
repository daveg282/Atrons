import React from 'react';

const impactStories = [
  {
    id: 1,
    title: 'Medical Screening Program',
    description: 'Provided free medical checkups and treatments for vulnerable communities, focusing on early disease detection.',
    icon: '🏥',
    category: 'Disease Prevention'
  },
  {
    id: 2,
    title: 'Autism Center Support',
    description: 'Regular donations and volunteer activities at autism centers to promote inclusion and support special needs education.',
    icon: '🧩',
    category: 'Community Development'
  },
  {
    id: 3,
    title: 'Book Donation Initiative',
    description: 'Collected and donated thousands of educational materials to schools and learning institutions to improve literacy.',
    icon: '📚',
    category: 'Basic Education'
  },
  {
    id: 4,
    title: 'Holiday Feeding Program',
    description: 'Organized community meals during holidays to ensure underprivileged families could celebrate with nourishment and dignity.',
    icon: '🍲',
    category: 'Maternal & Child Health'
  }
];

const ImpactStories = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">Our Community Impact</h2>
          <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg">
            Serving Ethiopia for 16 years through initiatives aligned with Rotary's areas of focus
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {impactStories.map((story) => (
            <div 
              key={story.id} 
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-blue-500 flex flex-col"
            >
              <div className="text-4xl mb-4">{story.icon}</div>
              <h3 className="text-xl font-bold text-blue-600 mb-3">{story.title}</h3>
              <p className="text-gray-700 mb-4 flex-grow">{story.description}</p>
              <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full self-start">
                {story.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactStories;