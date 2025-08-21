import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import Medical from '../assets/Medical.jpeg';
import Disablity from '../assets/A3.jpeg';
import AddisHoliday from '../assets/Addis.jpeg';
import Bunna from '../assets/Bunna.jpeg';
import Grc from '../assets/Grc.jpeg';

const projectsData = [
  {
    id: 1,
    title: "Medical Screening Program",
    tagline: "Healing communities through accessible healthcare",
    category: "health",
    heroImage: Medical,
    stats: "500+ beneficiaries served"
  },
  {
    id: 2,
    title: "Buna Tetu Fellowship",
    tagline: "Brewing connections over traditional coffee ceremonies",
    category: "fellowship",
    heroImage: Bunna,
    stats: "50+ coffee sessions held"
  },
  {
    id: 3,
    title: "Disability Support Program",
    tagline: "Creating inclusive spaces for neurodiverse individuals",
    category: "humanitarian",
    heroImage: Disablity,
    stats: "3 centers supported"
  },
  {
    id: 4,
    title: "Holiday Feeding Program",
    tagline: "Bringing festive joy to underprivileged families",
    category: "humanitarian",
    heroImage: AddisHoliday,
    stats: "1,200+ families served"
  },
  {
    id: 5,
    title: "Green Rotaract Initiative",
    tagline: "Cultivating sustainable environments for future generations",
    category: "environment",
    heroImage: Grc,
    stats: "500+ trees planted"
  }
];

const ProjectDetailHero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const { projectId } = useParams();
  const project = projectsData.find(p => p.id === parseInt(projectId));
  
  // Category-based gradient colors
  const categoryGradients = {
    health: "from-blue-700 via-blue-800 to-blue-900",
    fellowship: "from-amber-700 via-amber-800 to-amber-900",
    humanitarian: "from-purple-700 via-purple-800 to-purple-900",
    environment: "from-green-700 via-green-800 to-green-900"
  };

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  if (!project) {
    return (
      <section className="relative h-[80vh] min-h-[500px] max-h-[800px] w-full overflow-hidden bg-gray-900 flex items-center justify-center">
        <h1 className="text-white text-4xl">Project Not Found</h1>
      </section>
    );
  }

  return (
    <section className={`relative h-[80vh] min-h-[500px] max-h-[800px] w-full overflow-hidden bg-gradient-to-br ${categoryGradients[project.category]}`}>
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img 
          src={project.heroImage} 
          alt={project.title} 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Diagonal striped background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagonal-striped-brick.png')]"></div>
      </div>

      {/* Floating circles animation */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/10 backdrop-blur-sm"
            style={{
              width: `${Math.random() * 200 + 100}px`,
              height: `${Math.random() * 200 + 100}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, (Math.random() - 0.5) * 100],
              x: [0, (Math.random() - 0.5) * 100],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>

      {/* Content with animation */}
      <div className="container mx-auto h-full flex items-center justify-center relative z-10 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center max-w-4xl"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="inline-block px-4 py-2 mb-6 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium"
          >
            {project.category.charAt(0).toUpperCase() + project.category.slice(1)} Project
          </motion.div>
          
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-white"
            initial={{ letterSpacing: '0.2em' }}
            animate={{ letterSpacing: '0.05em' }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {project.title}
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl text-white/80 mb-8 mx-auto max-w-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {project.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center px-8 py-4 bg-white/20 hover:bg-white/30 text-white font-bold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              {project.stats}
            </motion.div>
            
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-4 bg-white text-gray-900 hover:bg-gray-100 font-bold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Get Involved
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
              </svg>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated scrolling indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ 
          y: [0, 15, 0],
          opacity: [0.6, 1, 0.6]
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
};

export default ProjectDetailHero;