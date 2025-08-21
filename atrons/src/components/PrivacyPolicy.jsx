import React from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaUserLock, FaDatabase } from 'react-icons/fa';

const PrivacyPolicy = () => {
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
            <FaShieldAlt className="text-blue-600 text-4xl" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
          <p className="text-gray-600">Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        <div className="space-y-8">
          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="border-b border-gray-200 pb-6"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <FaUserLock className="mr-2 text-blue-500" />
              1. Information We Collect
            </h2>
            <p className="text-gray-600 mb-4">
              We collect information when you register for events, subscribe to our newsletter, or make donations. This may include:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Name and contact information (email, phone number)</li>
              <li>Demographic information for event planning</li>
              <li>Payment details for donations (processed securely via third-party services)</li>
              <li>Website usage data through cookies</li>
            </ul>
          </motion.section>

          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="border-b border-gray-200 pb-6"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <FaDatabase className="mr-2 text-blue-500" />
              2. How We Use Your Information
            </h2>
            <p className="text-gray-600 mb-4">
              Your information helps us:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Process event registrations and donations</li>
              <li>Send newsletters and updates about club activities</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>
            <p className="text-gray-600 mt-4">
              We will never sell your personal information to third parties.
            </p>
          </motion.section>

          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-4">3. Your Rights</h2>
            <p className="text-gray-600 mb-4">
              You have the right to:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Access, update, or delete your personal information</li>
              <li>Opt-out of marketing communications</li>
              <li>Request a copy of your data</li>
              <li>Withdraw consent for data processing</li>
            </ul>
            <p className="text-gray-600 mt-4">
              To exercise these rights, please contact us at <a href="mailto:privacy@atronsrotaract.org" className="text-blue-600 hover:underline">privacy@atronsrotaract.org</a>.
            </p>
          </motion.section>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 text-center text-gray-500 text-sm"
        >
          <p>This policy may be updated periodically. We will notify you of significant changes.</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PrivacyPolicy;