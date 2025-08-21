import React from 'react';
import CoursesHero from '../components/CoursesHero';
import FeaturedCourse from '../components/FeaturedCourse';
import CoursesGrid from '../components/CoursesGrid';
import CoursesComingSoon from '../components/CoursesComingSoon';

const Courses = () => {
  return (
    <main>
      <CoursesHero />
      <CoursesComingSoon />
    </main>
  );
};

export default Courses;