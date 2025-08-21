import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCookieBite, FaTimes, FaCheck, FaCog } from 'react-icons/fa';

const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [cookies, setCookies] = useState({
    necessary: true,
    analytics: false,
    marketing: false
  });

  useEffect(() => {
    const consentGiven = localStorage.getItem('cookieConsent');
    if (!consentGiven) {
      setShowBanner(true);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('cookieConsent', 'all');
    setCookies({
      necessary: true,
      analytics: true,
      marketing: true
    });
    setShowBanner(false);
    initializeCookies(true, true);
  };

  const handleAcceptSelected = () => {
    localStorage.setItem('cookieConsent', 'custom');
    setShowBanner(false);
    initializeCookies(cookies.analytics, cookies.marketing);
  };

  const handleReject = () => {
    localStorage.setItem('cookieConsent', 'necessary');
    setCookies({
      necessary: true,
      analytics: false,
      marketing: false
    });
    setShowBanner(false);
    initializeCookies(false, false);
  };

  const initializeCookies = (analytics, marketing) => {
    if (analytics) {
      // Initialize Google Analytics or other tracking
      console.log('Analytics cookies enabled');
    }
    if (marketing) {
      // Initialize marketing cookies
      console.log('Marketing cookies enabled');
    }
    // Necessary cookies are always initialized
    console.log('Necessary cookies enabled');
  };

  const toggleCookie = (type) => {
    setCookies(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  return (
    <>
      <AnimatePresence>
        {showBanner && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed bottom-0 left-0 right-0 bg-white shadow-lg z-50 border-t border-gray-200"
          >
            <div className="max-w-7xl mx-auto p-4 sm:p-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
                <div className="flex items-start mb-4 md:mb-0">
                  <div className="bg-blue-100 p-2 rounded-full mr-4">
                    <FaCookieBite className="text-blue-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">We Value Your Privacy</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      We use cookies to enhance your browsing experience. By continuing, you agree to our{' '}
                      <a href="/cookie-policy" className="text-blue-600 hover:underline">Cookie Policy</a>.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 w-full md:w-auto">
                  <button
                    onClick={() => setShowSettings(!showSettings)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md flex items-center justify-center"
                  >
                    <FaCog className="mr-2" />
                    Preferences
                  </button>
                  <button
                    onClick={handleReject}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md"
                  >
                    Reject
                  </button>
                  <button
                    onClick={handleAcceptAll}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md"
                  >
                    Accept All
                  </button>
                </div>
              </div>

              {showSettings && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 pt-4 border-t border-gray-200"
                >
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Cookie Preferences</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">Necessary Cookies</p>
                        <p className="text-xs text-gray-500">Essential for the website to function</p>
                      </div>
                      <div className="bg-gray-200 rounded-full w-10 h-5 flex items-center justify-start p-0.5 cursor-not-allowed">
                        <div className="bg-blue-600 rounded-full w-4 h-4"></div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">Analytics Cookies</p>
                        <p className="text-xs text-gray-500">Help us improve our website</p>
                      </div>
                      <button
                        onClick={() => toggleCookie('analytics')}
                        className={`rounded-full w-10 h-5 flex items-center justify-start p-0.5 ${cookies.analytics ? 'bg-blue-100' : 'bg-gray-200'}`}
                      >
                        <div className={`rounded-full w-4 h-4 transition-transform ${cookies.analytics ? 'bg-blue-600 transform translate-x-5' : 'bg-gray-600'}`}></div>
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">Marketing Cookies</p>
                        <p className="text-xs text-gray-500">Used to personalize ads</p>
                      </div>
                      <button
                        onClick={() => toggleCookie('marketing')}
                        className={`rounded-full w-10 h-5 flex items-center justify-start p-0.5 ${cookies.marketing ? 'bg-blue-100' : 'bg-gray-200'}`}
                      >
                        <div className={`rounded-full w-4 h-4 transition-transform ${cookies.marketing ? 'bg-blue-600 transform translate-x-5' : 'bg-gray-600'}`}></div>
                      </button>
                    </div>

                    <button
                      onClick={handleAcceptSelected}
                      className="mt-4 w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md"
                    >
                      Save Preferences
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cookie Settings Button for later changes */}
      <button
        onClick={() => setShowBanner(true)}
        className="fixed bottom-4 left-4 bg-white shadow-md rounded-full p-3 z-40 hover:bg-gray-100 transition-colors"
        style={{ display: showBanner ? 'none' : 'block' }}
      >
        <FaCookieBite className="text-blue-600" />
      </button>
    </>
  );
};

export default CookieConsent;