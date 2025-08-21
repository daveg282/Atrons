import React from 'react';
import { motion } from 'framer-motion';

const CourseCategory = ({ category, items, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white shadow-xl rounded-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
    >
      <div className="bg-blue-600 p-4">
        <h3 className="text-xl font-bold text-white">{category}</h3>
      </div>
      <div className="p-6">
        <ul className="space-y-3">
          {items.map((item, i) => (
            <li key={i} className="flex items-start">
              <svg className="h-5 w-5 text-green-500 mt-1 mr-2 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
        <a
          href={`/courses/${category.toLowerCase().replace(/ /g, '-')}`}
          className="mt-6 inline-block w-full text-center bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition duration-300"
        >
          Explore Courses
        </a>
      </div>
    </motion.div>
  );
};

export default CourseCategory;