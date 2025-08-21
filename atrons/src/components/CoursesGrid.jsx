import React from 'react';
import { motion } from 'framer-motion';
import CourseCategory from './CourseCategory';

const courses = [
  {
    category: "Personal Development",
    items: [
      "Self-Discipline & Productivity Masterclass",
      "Growth Mindset & Confidence Building",
      "Emotional Intelligence (EQ) Training",
      "Goal-Setting & Achievement System",
      "Time Management & Prioritization"
    ],
    icon: "🧠",
    color: "bg-purple-100 text-purple-800"
  },
  {
    category: "Digital Marketing",
    items: [
      "Social Media Marketing Pro",
      "Content Creation & Storytelling",
      "SEO & Search Marketing",
      "Email Marketing Automation",
      "Data-Driven Marketing Strategies"
    ],
    icon: "📱",
    color: "bg-blue-100 text-blue-800"
  },
  {
    category: "Technology & Coding",
    items: [
      "Web Development Fundamentals",
      "Python for Beginners",
      "Mobile App Development",
      "Data Science Essentials",
      "AI & Machine Learning Basics"
    ],
    icon: "💻",
    color: "bg-green-100 text-green-800"
  },
  {
    category: "Business & Leadership",
    items: [
      "Entrepreneurship 101",
      "Effective Team Leadership",
      "Strategic Thinking & Planning",
      "Financial Literacy Workshop",
      "Public Speaking & Presentation"
    ],
    icon: "📈",
    color: "bg-yellow-100 text-yellow-800"
  },
  {
    category: "Creative Arts",
    items: [
      "Graphic Design Fundamentals",
      "Photography Masterclass",
      "Video Editing & Production",
      "Creative Writing Workshop",
      "Music Theory & Composition"
    ],
    icon: "🎨",
    color: "bg-pink-100 text-pink-800"
  }
];

const CoursesGrid = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Explore Our <span className="text-blue-600">Course</span> Catalog
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover transformative learning experiences across multiple disciplines
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <CourseCategory 
                category={course.category}
                items={course.items}
                icon={course.icon}
                color={course.color}
                index={index}
              />
            </motion.div>
          ))}
        </div>

       
      </div>
    </section>
  );
};

export default CoursesGrid;