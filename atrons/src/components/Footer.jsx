import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaChevronRight } from 'react-icons/fa';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [activeLink, setActiveLink] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('https://formsubmit.co/ajax/info@atronsrotaract.org', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          email: email,
          _subject: 'New Newsletter Subscription',
          _template: 'table',
          _captcha: 'false'
        })
      });

      if (response.ok) {
        setEmailSubmitted(true);
        setEmail('');
        setTimeout(() => setEmailSubmitted(false), 5000);
      } else {
        console.error('Form submission failed');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };


  const navLinks = [
    { name: 'Home', path: '/home' },
    { name: 'Projects', path: '/projects' },
    { name: 'About', path: '/about' },
    { name: 'Courses', path: '/courses' },
    { name: 'Contact', path: '/contact' }
  ];

  const socialLinks = [
    { 
      name: 'YouTube', 
      path: 'https://youtube.com/@RotaractClubofAtrons', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
        </svg>
      ),
      color: 'bg-gradient-to-br from-red-600 to-red-800'
    },
    { 
      name: 'Instagram', 
      path: 'https://instagram.com/atronsrotaract', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
        </svg>
      ),
      color: 'bg-gradient-to-br from-purple-500 to-pink-500'
    },
    { 
      name: 'Telegram', 
      path: 'https://t.me/atronsrotaract', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        </svg>
      ),
      color: 'bg-gradient-to-br from-blue-400 to-blue-600'
    },
    { 
      name: 'LinkedIn', 
      path: 'https://www.linkedin.com/search/results/all/?heroEntityKey=urn%3Ali%3Aorganization%3A68155601&keywords=Rotaract%20Club%20of%20Atrons&origin=ENTITY_SEARCH_HOME_HISTORY&sid=gxw', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      ),
      color: 'bg-gradient-to-br from-blue-700 to-blue-900'
    },
    { 
      name: 'TikTok', 
      path: 'https://tiktok.com/@rac_atrons', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
        </svg>
      ),
      color: 'bg-gradient-to-br from-black via-gray-800 to-pink-500'
    },
    { 
      name: 'Twitter', 
      path: 'https://twitter.com/AtronsRotaract', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
        </svg>
      ),
      color: 'bg-gradient-to-br from-blue-400 to-blue-600'
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 20
      }
    }
  };

  return (
    <footer className="bg-gradient-to-b from-blue-800 to-blue-900 text-white relative overflow-hidden">
      {/* Animated floating bubbles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/10 backdrop-blur-sm"
            style={{
              width: `${Math.random() * 200 + 50}px`,
              height: `${Math.random() * 200 + 50}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, (Math.random() - 0.5) * 50],
              x: [0, (Math.random() - 0.5) * 50],
              opacity: [0.05, 0.15, 0.05]
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>

      {/* Join Us Section with Wave Separator */}
      <div className="relative">
        <div className="absolute inset-x-0 top-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="text-white fill-current w-full h-16 sm:h-24">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
          </svg>
        </div>
        
        <section id="join" className="pt-24 pb-16 relative z-10">
          <div className="container mx-auto px-4 sm:px-6">
            <motion.div 
              className="max-w-4xl mx-auto"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
            >
              <motion.div className="text-center mb-10" variants={itemVariants}>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Community</h2>
                <motion.div 
                  className="w-24 h-1.5 bg-yellow-400 mx-auto mb-6 rounded-full"
                  whileHover={{ scaleX: 1.5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                />
                <p className="text-lg text-blue-100 mb-8">
                  Be part of our mission to make a positive impact in the community
                </p>
              </motion.div>
              
              {/* Newsletter signup form */}
              <motion.div 
                className="bg-white/10 backdrop-blur-sm p-6 sm:p-8 rounded-xl shadow-lg max-w-2xl mx-auto border border-blue-400/20"
                variants={itemVariants}
              >
                <h3 className="text-xl font-semibold mb-4 text-center text-white">Stay Updated</h3>
                <AnimatePresence mode="wait">
                  {emailSubmitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="text-center p-4 bg-green-500/20 rounded-lg border border-green-500"
                    >
                      <p className="text-white">Thank you for subscribing to our newsletter!</p>
                    </motion.div>
                  ) : (
                    <motion.form 
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit} 
                      action="https://formsubmit.co/info@atronsrotaract.org" 
                      method="POST"
                      className="space-y-4"
                    >
                      {/* FormSubmit hidden fields */}
                      <input type="hidden" name="_next" value="https://atronsrotaract.org/" />
                      <input type="hidden" name="_captcha" value="false" />
                      <input type="hidden" name="_subject" value="New Newsletter Subscription" />
                      <input type="hidden" name="_template" value="table" />
                      
                      <div className="flex flex-col sm:flex-row gap-3">
                        <motion.input
                          type="email"
                          name="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email"
                          required
                          className="flex-1 px-4 py-3 rounded-lg bg-white/5 border border-blue-300/30 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
                          whileFocus={{ scale: 1.02 }}
                        />
                        <motion.button 
                          type="submit"
                          whileHover={{ 
                            scale: 1.05,
                            boxShadow: '0 5px 15px rgba(251, 191, 36, 0.4)'
                          }}
                          whileTap={{ scale: 0.98 }}
                          className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 font-semibold rounded-lg hover:from-yellow-300 hover:to-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 focus:ring-offset-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl"
                        >
                          Subscribe
                        </motion.button>
                      </div>
                      <p className="text-xs text-blue-200/80 text-center">
                        We respect your privacy. Unsubscribe at any time.
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </div>
      
      {/* Main Footer Content */}
      <div className="py-12 border-t border-blue-600/30 relative z-10">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {/* Club Info */}
            <motion.div className="md:col-span-4 lg:col-span-5" variants={itemVariants}>
              <div className="flex items-center space-x-3 mb-6">
                <motion.div 
                  className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="font-bold text-blue-800 text-lg">RC</span>
                </motion.div>
                <h3 className="text-xl font-bold text-white">Rotaract Club of Atrons</h3>
              </div>
              <p className="text-blue-100 mb-6">
                Empowering youth through service, leadership development, and community engagement since 2008.
              </p>
              <div className="flex space-x-3">
                {socialLinks.map((link) => (
                  <motion.a 
                    key={link.name}
                    href={link.path} 
                    aria-label={link.name}
                    className={`w-10 h-10 rounded-full ${link.color} flex items-center justify-center text-white shadow-md`}
                    whileHover={{ 
                      scale: 1.1,
                      rotate: [0, -10, 10, 0],
                      boxShadow: '0 5px 15px rgba(0,0,0,0.3)'
                    }}
                    whileTap={{ scale: 0.9 }}
                    onMouseEnter={() => setActiveLink(link.name)}
                    onMouseLeave={() => setActiveLink(null)}
                  >
                    <motion.span 
                      animate={{ 
                        scale: activeLink === link.name ? [1, 1.2, 1] : 1,
                        rotate: activeLink === link.name ? [0, 20, -20, 0] : 0
                      }}
                      transition={{ duration: 0.6 }}
                    >
                      {link.icon}
                    </motion.span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
            
            {/* Quick Links */}
            <motion.div className="md:col-span-2 lg:col-span-2" variants={itemVariants}>
              <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
              <ul className="space-y-3">
                {navLinks.slice(0, 3).map((link) => (
                  <motion.li 
                    key={link.name}
                    whileHover={{ x: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <a 
                      href={link.path} 
                      className="text-blue-200 hover:text-yellow-400 transition-colors duration-300 flex items-center group"
                    >
                      <motion.span 
                        className="w-2 h-2 bg-yellow-400 rounded-full mr-2"
                        initial={{ opacity: 0, x: -10 }}
                        whileHover={{ opacity: 1, x: 0 }}
                      />
                      {link.name}
                      <FaChevronRight className="ml-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            
            {/* More Links */}
            <motion.div className="md:col-span-2 lg:col-span-2" variants={itemVariants}>
              <h4 className="text-lg font-semibold mb-4 text-white">More</h4>
              <ul className="space-y-3">
                {navLinks.slice(3).map((link) => (
                  <motion.li 
                    key={link.name}
                    whileHover={{ x: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <a 
                      href={link.path} 
                      className="text-blue-200 hover:text-yellow-400 transition-colors duration-300 flex items-center group"
                    >
                      <motion.span 
                        className="w-2 h-2 bg-yellow-400 rounded-full mr-2"
                        initial={{ opacity: 0, x: -10 }}
                        whileHover={{ opacity: 1, x: 0 }}
                      />
                      {link.name}
                      <FaChevronRight className="ml-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            
            {/* Contact Info */}
            <motion.div className="md:col-span-4 lg:col-span-3" variants={itemVariants}>
              <h4 className="text-lg font-semibold mb-4 text-white">Contact Us</h4>
              <div className="space-y-4">
                <motion.div 
                  className="flex items-start space-x-3 p-3 bg-blue-900/30 rounded-lg hover:bg-blue-900/50 transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  <div className="p-1.5 bg-blue-700 rounded-lg">
                    <FaMapMarkerAlt className="h-5 w-5 text-yellow-400" />
                  </div>
                  <span className="text-blue-100">Addis Ababa, Ethiopia</span>
                </motion.div>
                <motion.div 
                  className="flex items-start space-x-3 p-3 bg-blue-900/30 rounded-lg hover:bg-blue-900/50 transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  <div className="p-1.5 bg-blue-700 rounded-lg">
                    <FaEnvelope className="h-5 w-5 text-yellow-400" />
                  </div>
                  <span className="text-blue-100">info@atronsrotaract.org</span>
                </motion.div>
                <motion.div 
                  className="flex items-start space-x-3 p-3 bg-blue-900/30 rounded-lg hover:bg-blue-900/50 transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  <div className="p-1.5 bg-blue-700 rounded-lg">
                    <FaPhone className="h-5 w-5 text-yellow-400" />
                  </div>
                  <span className="text-blue-100">+251915575075 </span>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Copyright */}
      <motion.div 
        className="py-4 border-t border-blue-600/30 text-center text-sm text-blue-300/80 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: 1,
          transition: { delay: 0.5 }
        }}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.p
              animate={{
                opacity: scrollY > 100 ? 0.6 : 1,
                transition: { duration: 0.3 }
              }}
            >
              © {new Date().getFullYear()} Rotaract Club of Atrons. All rights reserved.
            </motion.p>
            <div className="flex space-x-4 mt-2 md:mt-0">
              <motion.a 
                href="/privacy" 
                className="hover:text-yellow-400 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
              >
                Privacy Policy
              </motion.a>
              <motion.a 
                href="/terms" 
                className="hover:text-yellow-400 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
              >
                Terms of Service
              </motion.a>
              <motion.a 
                href="/cookies" 
                className="hover:text-yellow-400 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
              >
                Cookie Policy
              </motion.a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Back to top button */}
      <AnimatePresence>
        {scrollY > 300 && (
          <motion.a
            href="#"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-xl flex items-center justify-center z-50"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </motion.a>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;