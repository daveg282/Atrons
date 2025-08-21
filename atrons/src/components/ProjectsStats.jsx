import React from 'react';

const ProjectsStats = ({ count }) => {
    return (
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Our Impact in Numbers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/10 p-8 rounded-xl backdrop-blur-sm">
              <div className="text-4xl font-bold mb-2">{count}+</div>
              <div className="text-xl">Completed Projects</div>
            </div>
            <div className="bg-white/10 p-8 rounded-xl backdrop-blur-sm">
              <div className="text-4xl font-bold mb-2">25+</div>
              <div className="text-xl">Communities Served</div>
            </div>
            <div className="bg-white/10 p-8 rounded-xl backdrop-blur-sm">
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-xl">Lives Impacted</div>
            </div>
          </div>
        </div>
      </section>
    );
  };
  
  export default ProjectsStats;