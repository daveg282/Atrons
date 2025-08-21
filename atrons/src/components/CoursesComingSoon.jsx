import React from 'react';
import { motion } from 'framer-motion';

const CoursesComingSoon = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">📚</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-blue-800 mb-4">
            Leadership Academy <span className="text-yellow-500">Coming Soon</span>
          </h2>
          <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Rotaract Atrons is developing a professional development program aligned with Rotary's focus areas
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-8 md:p-12 max-w-4xl mx-auto"
        >
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                What to Expect
              </h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <span className="text-yellow-500 mr-2">✓</span>
                  <span>Quarterly training cycles (Jan-Mar, Apr-Jun, etc.)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-500 mr-2">✓</span>
                  <span>Modules on Entrepreneurship, Leadership, and Self-Improvement</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-500 mr-2">✓</span>
                  <span>Certification upon completion</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-500 mr-2">✓</span>
                  <span>Networking with 4,000+ Rotaract professionals</span>
                </li>
              </ul>
            </div>
            <div className="flex-1 bg-blue-50 rounded-lg p-6 border-2 border-dashed border-blue-200 text-center">
              <div className="text-6xl mb-4">⏳</div>
              <h4 className="text-xl font-semibold text-blue-700 mb-2">
                Launching Soon!
              </h4>
              <p className="text-blue-600">
                Follow our social media for updates
                <br />
                <a href="https://t.me/racatronsyellow" className="underline hover:text-blue-800">
                  @RACAtrons
                </a>
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-16"
        >
          <a
            href="https://inernett.com"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-lg transition duration-300"
          >
            Made In Collaboration With Inernett
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CoursesComingSoon;