import { useEffect } from 'react';

export const useCookieConsent = () => {
  useEffect(() => {
    const loadScripts = () => {
      const consent = localStorage.getItem('cookieConsent');
      
      // Always load necessary scripts
      loadNecessaryCookies();
      
      if (consent === 'all' || (consent === 'custom' && getCookiePreference('analytics'))) {
        loadAnalyticsCookies();
      }
      
      if (consent === 'all' || (consent === 'custom' && getCookiePreference('marketing'))) {
        loadMarketingCookies();
      }
    };

    const loadNecessaryCookies = () => {
      // Load essential cookies (session management, etc.)
      console.log('Loading necessary cookies');
    };

    const loadAnalyticsCookies = () => {
      // Example: Google Analytics
      console.log('Loading analytics cookies');
      // window.gtag('config', 'GA_MEASUREMENT_ID');
    };

    const loadMarketingCookies = () => {
      // Example: Facebook Pixel
      console.log('Loading marketing cookies');
      // fbq('init', 'FB_PIXEL_ID');
    };

    const getCookiePreference = (type) => {
      const preferences = JSON.parse(localStorage.getItem('cookiePreferences') || '{}');
      return preferences[type] || false;
    };

    loadScripts();
  }, []);
};