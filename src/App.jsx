import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Projects from './components/Projects'
import WhyMe from './components/WhyMe'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Contact from './components/Contact'

import Footer from './components/Footer'
import FadeInSection from './components/FadeInSection';

import { useEffect } from 'react';

function App() {
  useEffect(() => {
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="app">
      <Header />
      <Hero />
      <FadeInSection delay="0.2s"><Stats /></FadeInSection>
      <FadeInSection><Skills /></FadeInSection>
      <FadeInSection><Experience /></FadeInSection>
      <FadeInSection><Projects /></FadeInSection>
      <FadeInSection><Certifications /></FadeInSection>
      <FadeInSection><WhyMe /></FadeInSection>
      <FadeInSection><Contact /></FadeInSection>
      <Footer />
    </div>
  )
}

export default App
