import React from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaShieldAlt, 
  FaGavel, 
  FaCookieBite,
  FaChevronRight
} from 'react-icons/fa';

const PolicyHero = () => {
  const location = useLocation();
  
  const policyData = {
    '/privacy': {
      title: 'Privacy Policy',
      icon: <FaShieldAlt className="text-white" />,
      description: 'How we protect and use your personal information',
      breadcrumbs: ['Home', 'Privacy']
    },
    '/terms': {
      title: 'Terms of Service',
      icon: <FaGavel className="text-white" />,
      description: 'Rules and guidelines for using our services',
      breadcrumbs: ['Home', 'Terms']
    },
    '/cookies': {
      title: 'Cookie Policy',
      icon: <FaCookieBite className="text-white" />,
      description: 'How we use cookies and tracking technologies',
      breadcrumbs: ['Home', 'Cookies']
    }
  };

  const currentPolicy = policyData[location.pathname] || policyData['/privacy-policy'];

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-24 px-10 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center space-x-2 text-sm mb-4">
          {currentPolicy.breadcrumbs.map((item, index) => (
            <React.Fragment key={item}>
              <span className="hover:underline cursor-pointer">{item}</span>
              {index < currentPolicy.breadcrumbs.length - 1 && (
                <FaChevronRight className="text-xs opacity-70" />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="flex items-start space-x-4">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="text-3xl p-2 bg-white/20 rounded-lg"
          >
            {currentPolicy.icon}
          </motion.div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-1">
              {currentPolicy.title}
            </h1>
            <p className="text-blue-100 opacity-90">
              {currentPolicy.description}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PolicyHero;