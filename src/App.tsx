import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Preloader from './components/Preloader';
import CursorFollower from './components/CursorFollower';
import Stats from './components/Stats';
import Pillars from './components/Pillars';
import Institutes from './components/Institutes';
import Tech from './components/Tech';
import Sanctum from './components/Sanctum';
import Faculty from './components/Faculty';
import BodyExplorer from './components/BodyExplorer';
import Journey from './components/Journey';
import Testimonials from './components/Testimonials';
import Emergency from './components/Emergency';
import Booking from './components/Booking';
import Footer from './components/Footer';

export const App: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    // Track scroll progress for indicator bar
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleScrollToBooking = () => {
    const target = document.querySelector('#booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-white font-body text-darkText">
      <Preloader />
      <CursorFollower />
      {/* Pinned Top Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[3px] bg-accent z-50 transition-all duration-100 ease-out origin-left"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      {/* Navigation */}
      <Navbar onContactClick={handleScrollToBooking} />

      {/* Main Page Sections */}
      <main>
        <Hero onContactClick={handleScrollToBooking} />
        <Stats />
        <Pillars />
        <Institutes />
        <Tech />
        <Sanctum />
        <BodyExplorer />
        <Faculty />
        <Journey />
        <Testimonials />
        <Emergency />
        <Booking />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};
export default App;
