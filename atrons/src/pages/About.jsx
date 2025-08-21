import React from 'react';
import AboutHero from '../components/Abouthero';
import OurStory from '../components/OurStory';
import CoreValues from '../components/CoreValues';
import ImpactNumbers from '../components/ImpactNumbers';
import ImpactStories from '../components/ImpactStories';
import TeamGallery from '../components/TeamGallery';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import CallToAction from '../components/CallToAction';

const About = () => {
  return (
    <div>
      <AboutHero />
      <OurStory />
      <CoreValues />
      <ImpactNumbers />
      <ImpactStories />
    </div>
  );
};

export default About;