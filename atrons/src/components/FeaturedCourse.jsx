import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const featuredCourses = [
  { 
    title: "Self-Discipline & Productivity", 
    description: "Master focus and efficiency with proven techniques",
    link: "/enroll" 
  },
  { 
    title: "Social Media for Impact", 
    description: "Build influence and engagement online",
    link: "/enroll" 
  },
  { 
    title: "Effective Communication & Persuasion", 
    description: "Speak with confidence and influence",
    link: "/enroll" 
  },
];

const FeaturedCourse = () => {
  const [currentFeature, setCurrentFeature] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % featuredCourses.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Featured <span className="text-blue-600">Courses</span>
        </h2>
        
        <div className="max-w-3xl mx-auto">
          {featuredCourses.map((course, index) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: index === currentFeature ? 1 : 0,
                y: index === currentFeature ? 0 : 20
              }}
              transition={{ duration: 0.5 }}
              className={`${index === currentFeature ? 'block' : 'hidden absolute'} bg-white p-8 rounded-xl shadow-lg text-center`}
            >
              <h3 className="text-2xl font-bold text-blue-600 mb-3">{course.title}</h3>
              <p className="text-gray-600 mb-6">{course.description}</p>
              <a
                href={course.link}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition duration-300 shadow-md hover:shadow-lg"
              >
                Enroll Now
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCourse;