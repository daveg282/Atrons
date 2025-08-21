import React from 'react';
import ProjectsHero from '../components/ProjectsHero';
import ProjectCard from '../components/ProjectCard';
import ProjectsStats from '../components/ProjectsStats';
import ProjectsCTA from '../components/ProjectsCTA';
import Projects from '../components/Projects';
import FAQ from '../components/FAQ';

const OurProjects = () => {
  const projects = [
    { 
      id: 1, 
      title: 'Medical Commission', 
      description: 'Our medical outreach program provides free healthcare services to underserved communities, including health screenings, vaccinations, and essential treatments.', 
      image: '/images/medical.jpg' 
    },
    { 
      id: 2, 
      title: 'Addis Holiday Lunch', 
      description: 'Annual holiday initiative bringing warm meals and festive cheer to families in need across Addis Ababa during holiday seasons.', 
      image: '/images/holiday.jpg' 
    },
    { 
      id: 3, 
      title: 'Agriculture Initiative', 
      description: 'Supporting local farmers with training, resources, and sustainable farming techniques to improve food security and livelihoods.', 
      image: '/images/agriculture.jpg' 
    },
    { 
      id: 4, 
      title: 'Education for All', 
      description: 'Building schools, providing learning materials, and offering scholarships to ensure access to quality education for children in rural areas.', 
      image: '/images/education.jpg' 
    },
  ];

  return (
    <div className="bg-white">
      <ProjectsHero />
      <Projects /> 
      <FAQ />
    </div>
  );
};

export default OurProjects;