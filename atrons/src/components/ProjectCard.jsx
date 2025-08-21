import React from 'react';

const ProjectCard = ({ project, index }) => {
    return (
      <div 
        className={`flex flex-col md:flex-row items-center mb-20 gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
        data-aos={index % 2 === 0 ? "fade-left" : "fade-right"}
      >
        <div className="w-full md:w-1/2 overflow-hidden rounded-xl shadow-xl">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
        <div className="w-full md:w-1/2">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-blue-600">{project.title}</h2>
          <p className="text-gray-700 text-lg mb-6">{project.description}</p>
          <a 
            href={`/projects/${project.id}`} 
            className="inline-block bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition duration-300"
          >
            Learn More
          </a>
        </div>
      </div>
    );
  };
  
  export default ProjectCard;