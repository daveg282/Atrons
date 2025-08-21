import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaExclamationTriangle } from 'react-icons/fa';

const NotFound = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-white p-4 text-center"
    >
      {/* Animated 404 text */}
      <motion.div
        initial={{ scale: 0.8, y: -20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 100 }}
        className="relative mb-8"
      >
        <motion.h1 
          className="text-9xl font-bold text-gray-800 relative"
          animate={{
            color: ['#1e40af', '#1e3a8a', '#1e3a8a'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: 'reverse'
          }}
        >
          404
        </motion.h1>
        <motion.div
          className="absolute -top-4 -right-4"
          animate={{
            rotate: [0, 20, -20, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: 'reverse'
          }}
        >
          <FaExclamationTriangle className="text-yellow-500 text-5xl" />
        </motion.div>
      </motion.div>

      {/* Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-md mb-8"
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Oops! Page Not Found</h2>
        <p className="text-lg text-gray-600">
          The page you're looking for doesn't exist or may have been moved. 
          Let's get you back on track.
        </p>
      </motion.div>

      {/* Back home button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Link
          to="/"
          className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-lg transition-all duration-300 group"
        >
          <motion.span
            whileHover={{ x: -5 }}
            className="mr-2 group-hover:-translate-x-1 transition-transform"
          >
            <FaArrowLeft />
          </motion.span>
          Back to Home
        </Link>
      </motion.div>

      {/* Floating decorative elements */}
      <motion.div
        className="absolute bottom-10 left-10 w-20 h-20 rounded-full bg-blue-200 opacity-20"
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-1/3 right-20 w-16 h-16 rounded-full bg-yellow-200 opacity-20"
        animate={{
          y: [0, 20, 0],
          scale: [1, 0.9, 1]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
      <motion.div
        className="absolute top-2/4 left-1/4 w-12 h-12 rounded-full bg-purple-200 opacity-20"
        animate={{
          y: [0, -15, 0],
          scale: [1, 1.05, 1]
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5
        }}
      />
    </motion.div>
  );
};

export default NotFound;