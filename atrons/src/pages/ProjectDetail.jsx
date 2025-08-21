import React from 'react';
import ProjectDetails from '../components/ProjectDetails';
import ProjectDetailHero from '../components/ProjectDetailHero';

const ProjectDetailPage = () => {
  return (
    <div className="overflow-hidden">
      <ProjectDetailHero />
      <ProjectDetails />
    </div>
  );
};

export default ProjectDetailPage;