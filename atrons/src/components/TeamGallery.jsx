import React from 'react';

const TeamGallery = () => {
  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">Our Community</h2>
          <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg">
            A diverse group of passionate individuals united by the desire to make a difference
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[1,2,3,4,5,6,7,8].map((item) => (
            <div key={item} className="relative group overflow-hidden rounded-lg shadow-md aspect-square">
              <img 
                src={`https://source.unsplash.com/random/500x500/?volunteer,${item}`}
                alt={`Team member ${item}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div className="text-white">
                  <h4 className="font-bold">Team Member</h4>
                  <p className="text-sm text-white/80">Role/Position</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-medium transition duration-300 shadow-lg hover:shadow-xl">
            Meet Our Team
          </button>
        </div>
      </div>
    </section>
  );
};

export default TeamGallery;