import React, { useEffect, useRef } from 'react';
import NavBar from './components/NavBar';
import Hero from './sections/Hero';
import About from './sections/About';
import Education from './sections/Education';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import AnimatedBackground from './components/AnimatedBackground';
import CustomCursor from './components/CustomCursor';
import LoadingOverlay from './components/LoadingOverlay';

function useRevealOnScroll() {
  const containerRef = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('active');
      });
    }, { threshold: 0.2 });
    const els = containerRef.current?.querySelectorAll('.reveal');
    els?.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  return containerRef;
}

export default function App() {
  const revealRef = useRevealOnScroll();

  return (
    <div className="min-h-screen bg-dark text-white relative">
      <LoadingOverlay />
      <CustomCursor />
      <AnimatedBackground />
      <div className="relative z-10">
        <NavBar />
        <main ref={revealRef}>
          <section id="home" className="section">
            <Hero />
          </section>
          <section id="about" className="section reveal">
            <About />
          </section>
           <section id="education" className="section reveal">
            <Education />
          </section>
          <section id="skills" className="section reveal">
            <Skills />
          </section>
          <section id="projects" className="section reveal">
            <Projects />
          </section>
          <section id="contact" className="section reveal">
            <Contact />
          </section>
        </main>
        <footer className="text-center text-white/60 py-10">© {new Date().getFullYear()} Bhavika Hotwani </footer>
      </div>
    </div>
  );
}
