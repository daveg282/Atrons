import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import AboutUs from '../components/About';
import Projects from '../components/Projects';
import Team from '../components/Team';
import JoinUs from '../components/JoinUs';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div>
      <Hero />
      <Projects />
      <Team />
    </div>
  );
};

export default Home;