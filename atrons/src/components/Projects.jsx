import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import Medical from '../assets/Medical.jpeg';
import Disablity from '../assets/A3.jpeg';
import AddisHoliday from '../assets/Addis.jpeg';
import Bunna from '../assets/Bunna.jpeg';
import Grc from '../assets/Grc.jpeg';

const Projects = () => {
  const [filter, setFilter] = useState("all");
  const [hoveredProject, setHoveredProject] = useState(null);
  const navigate = useNavigate();

  const projectsData = [
    {
      id: 1,
      title: "Medical Screening Program",
      description: "Providing free medical checkups and treatments for vulnerable communities, focusing on early disease detection and prevention.",
      image: Medical,
      category: "health",
      stats: "500+ beneficiaries served",
      impact: "Detected early signs of chronic diseases in 30% of participants",
      duration: "Ongoing since 2018",
      partners: ["Ministry of Health", "Local Hospitals"]
    },
    {
      id: 2,
      title: "Buna Tetu Fellowship",
      description: "Our legendary coffee gatherings where members network over traditional Ethiopian coffee ceremonies.",
      image: Bunna,
      category: "fellowship",
      stats: "50+ coffee sessions held",
      impact: "Strengthened community bonds among members",
      duration: "Monthly since 2010",
      partners: ["Local coffee farmers"]
    },
    {
      id: 3,
      title: "Disability Support Program",
      description: "Supporting disability centers through donations, volunteer work, and awareness initiatives.",
      image: Disablity,
      category: "humanitarian",
      stats: "3 centers supported",
      impact: "Improved services for 200+ individuals",
      duration: "Quarterly since 2015",
      partners: ["Ethiopian Disability Association"]
    },
    {
      id: 4,
      title: "Holiday Feeding Program",
      description: "Organizing community meals during holidays to ensure underprivileged families can celebrate with dignity.",
      image: AddisHoliday,
      category: "humanitarian",
      stats: "5 annual events",
      impact: "Served meals to 1,200+ families",
      duration: "Annual since 2012",
      partners: ["City Administration", "Local Businesses"]
    },
    {
      id: 5,
      title: "Green Rotaract Initiative",
      description: "Combating climate change through tree planting, waste management, and eco-education.",
      image: Grc,
      category: "environment",
      stats: "12+ cleanups | 500+ trees planted",
      impact: "Improved green spaces in 4 neighborhoods",
      duration: "Monthly since 2019",
      partners: ["District 9212", "Environmental Protection Authority"]
    }
  ];

  const filteredProjects = filter === "all" 
    ? projectsData 
    : projectsData.filter(project => project.category === filter);

  const categoryColors = {
    health: "bg-red-100 text-red-800 border-red-300",
    fellowship: "bg-yellow-100 text-yellow-800 border-yellow-300",
    humanitarian: "bg-purple-100 text-purple-800 border-purple-300",
    environment: "bg-green-100 text-green-800 border-green-300"
  };

  const handleProjectClick = (projectId) => {
    navigate(`/projects/${projectId}`);
  };

  return (
    <section id="projects" className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-800 mb-4">
            Our Community Projects
          </h2>
          <div className="w-24 h-1.5 bg-yellow-400 mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-700 max-w-2xl mx-auto text-base sm:text-lg md:text-xl leading-relaxed">
            Serving Ethiopia for 16+ years through medical, educational, and humanitarian initiatives.
          </p>
        </div>

        <div className="flex overflow-x-auto pb-4 mb-10 md:mb-16 scrollbar-hide">
          <div className="flex flex-nowrap gap-2 mx-auto px-2">
            {["all", "health", "fellowship", "humanitarian", "environment"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`flex-shrink-0 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 transform hover:scale-105 whitespace-nowrap ${
                  filter === cat
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-100 shadow-sm"
                }`}
              >
                {cat === "all" ? "All Projects" : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:gap-12">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              className={`relative group overflow-hidden rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${
                hoveredProject === project.id ? "ring-2 md:ring-4 ring-blue-400" : ""
              }`}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => handleProjectClick(project.id)}
              style={{ cursor: 'pointer' }}
            >
              <div className="flex flex-col md:flex-row">
                <div className="w-full md:w-1/2 h-48 sm:h-56 md:h-64 lg:h-72 xl:h-80 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                
                <div className="w-full md:w-1/2 p-5 sm:p-6 md:p-7 lg:p-8 bg-white">
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold mb-3 border ${
                    categoryColors[project.category]
                  }`}>
                    {project.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold mb-3 text-gray-900 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-5">{project.description}</p>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-xs sm:text-sm font-medium text-gray-500">
                      {project.stats}
                    </span>
                    <button 
                      className="px-4 sm:px-5 py-2 bg-blue-600 text-white text-sm sm:text-base font-medium rounded-lg hover:bg-blue-700 transition-colors duration-300 transform hover:-translate-y-0.5"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleProjectClick(project.id);
                      }}
                    >
                      Learn More →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 md:mt-20 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {[
            { value: "700+", label: "Total Projects", icon: "📋" },
            { value: "16", label: "Years of Service", icon: "📅" },
            { value: "4,000+", label: "Volunteers", icon: "👥" },
            { value: "500K+", label: "Funds Raised (ETB)", icon: "💰" }
          ].map((stat, index) => (
            <div 
              key={index}
              className="bg-white p-4 sm:p-5 md:p-6 rounded-lg md:rounded-xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 text-center"
            >
              <div className="text-2xl sm:text-3xl md:text-4xl mb-1 sm:mb-2">{stat.icon}</div>
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-600 mb-1 sm:mb-2">
                {stat.value}
              </div>
              <p className="text-xs sm:text-sm text-gray-700 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;