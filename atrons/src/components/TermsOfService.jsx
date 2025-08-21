import React from 'react';
import { motion } from 'framer-motion';
import { FaGavel, FaExclamationTriangle, FaHandshake } from 'react-icons/fa';

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6 sm:p-8"
      >
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <FaGavel className="text-blue-600 text-4xl" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms of Service</h1>
          <p className="text-gray-600">Effective date: {new Date().toLocaleDateString()}</p>
        </div>

        <div className="space-y-8">
          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="border-b border-gray-200 pb-6"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <FaHandshake className="mr-2 text-blue-500" />
              1. Membership and Participation
            </h2>
            <p className="text-gray-600 mb-4">
              By joining Rotaract Club of Atrons, you agree to:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Abide by Rotary International's principles and values</li>
              <li>Participate in club activities and meetings when possible</li>
              <li>Maintain respectful conduct at all events</li>
              <li>Pay membership dues promptly (if applicable)</li>
            </ul>
          </motion.section>

          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="border-b border-gray-200 pb-6"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <FaExclamationTriangle className="mr-2 text-blue-500" />
              2. Prohibited Activities
            </h2>
            <p className="text-gray-600 mb-4">
              Members must not:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Use club resources for personal gain</li>
              <li>Engage in discriminatory or harassing behavior</li>
              <li>Misrepresent the club or Rotary International</li>
              <li>Violate local laws during club activities</li>
            </ul>
          </motion.section>

          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-4">3. Liability</h2>
            <p className="text-gray-600">
              The Rotaract Club of Atrons is not liable for:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600 mt-2">
              <li>Personal injuries during events (except due to gross negligence)</li>
              <li>Lost or stolen property at meetings or events</li>
              <li>Content posted by members on personal social media accounts</li>
            </ul>
            <p className="text-gray-600 mt-4">
              Participation in service projects is at your own risk.
            </p>
          </motion.section>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 text-center text-gray-500 text-sm"
        >
          <p>Violation of these terms may result in membership termination.</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default TermsOfService;