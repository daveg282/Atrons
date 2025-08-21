import React from 'react';
import { motion } from 'framer-motion';
import { FaCookieBite, FaChartPie, FaToggleOn } from 'react-icons/fa';

const CookiePolicy = () => {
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
            <FaCookieBite className="text-blue-600 text-4xl" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Cookie Policy</h1>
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
              <FaChartPie className="mr-2 text-blue-500" />
              1. What Are Cookies?
            </h2>
            <p className="text-gray-600 mb-4">
              Cookies are small text files stored on your device when you visit our website. They help us:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Remember your preferences</li>
              <li>Analyze website traffic</li>
              <li>Improve user experience</li>
            </ul>
          </motion.section>

          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="border-b border-gray-200 pb-6"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <FaToggleOn className="mr-2 text-blue-500" />
              2. Types of Cookies We Use
            </h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Purpose</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">Essential</td>
                    <td className="px-4 py-3 text-sm text-gray-600">Website functionality</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">Session</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">Analytics</td>
                    <td className="px-4 py-3 text-sm text-gray-600">Visitor statistics</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">1 year</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">Preference</td>
                    <td className="px-4 py-3 text-sm text-gray-600">Remember settings</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">1 month</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.section>

          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-4">3. Managing Cookies</h2>
            <p className="text-gray-600 mb-4">
              You can control cookies through your browser settings:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Delete existing cookies</li>
              <li>Block all or certain cookies</li>
              <li>Set preferences for each website</li>
            </ul>
            <p className="text-gray-600 mt-4">
              Note: Disabling essential cookies may affect website functionality.
            </p>
          </motion.section>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 text-center text-gray-500 text-sm"
        >
          <p>By continuing to use our site, you consent to our use of cookies as described in this policy.</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default CookiePolicy;