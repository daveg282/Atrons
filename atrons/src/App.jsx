import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import ProjectsPage from './pages/Projects';
import CoursesPage from './pages/Courses';
import ContactPage from './pages/Contact';
import Footer from './components/Footer';
import SignUp from './components/Signup';
import About from './pages/About';
import ProjectDetailPage from './pages/ProjectDetail';
import ScrollToTop from './pages/Scroll';
import NotFound from './NotFound';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Cookies from './pages/Cookies';
import CookieConsent from './components/CookieConsent';
import { useCookieConsent } from './useCookieConsent';

const App = () => {
  // Initialize cookie consent functionality
  useCookieConsent();

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* Cookie Consent Banner - will only show if consent not given */}
        <CookieConsent />
        
        <Header />
        
        <main className="flex-grow">
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/cookies" element={<Cookies />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
};

export default App;