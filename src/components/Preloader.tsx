import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import { Shield } from 'lucide-react';

export const Preloader: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Count up from 0 to 100
    const duration = 1200; // 1.2 seconds
    const intervalTime = 25;
    const steps = duration / intervalTime;
    let currentStep = 0;

    // Disable scrolling when preloader is active
    document.body.style.overflow = 'hidden';

    const interval = setInterval(() => {
      currentStep++;
      const nextProgress = Math.min(100, Math.round((currentStep / steps) * 100));
      setProgress(nextProgress);

      if (nextProgress === 100) {
        clearInterval(interval);
        setTimeout(() => {
          triggerExitAnimation();
        }, 250);
      }
    }, intervalTime);

    const triggerExitAnimation = () => {
      const tl = gsap.timeline({
        onComplete: () => {
          setIsDone(true);
          document.body.style.overflow = '';
        }
      });

      // 1. Fade out the text and logo content
      tl.to('.preloader-content', { opacity: 0, y: -20, duration: 0.4, ease: 'power2.inOut' });

      // 2. Slide curtains apart smoothly
      tl.to('.preloader-curtain-top', { y: '-100%', duration: 0.9, ease: 'power4.inOut' }, '-=0.1');
      tl.to('.preloader-curtain-bottom', { y: '100%', duration: 0.9, ease: 'power4.inOut' }, '<');
    };

    return () => {
      clearInterval(interval);
      document.body.style.overflow = '';
    };
  }, []);

  if (isDone) return null;

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden select-none">
      {/* Top Curtain */}
      <div className="preloader-curtain-top fixed top-0 left-0 w-full h-[51%] bg-[#080E1C] z-50 pointer-events-auto border-b border-white/5" />
      
      {/* Bottom Curtain */}
      <div className="preloader-curtain-bottom fixed bottom-0 left-0 w-full h-[51%] bg-[#080E1C] z-50 pointer-events-auto border-t border-white/5" />

      {/* Loader Content */}
      <div className="preloader-content fixed inset-0 flex flex-col items-center justify-center z-[51] text-white space-y-6">
        
        {/* Glowing Logo */}
        <div className="relative flex items-center justify-center w-16 h-16 rounded-full border border-accent/30 bg-accent/5 shadow-[0_0_30px_rgba(212,175,55,0.1)]">
          <Shield className="w-8 h-8 text-accent animate-pulse" />
          <div className="absolute inset-0 rounded-full border border-accent/10 scale-125 animate-ping" style={{ animationDuration: '3s' }} />
        </div>

        {/* Text headings */}
        <div className="text-center space-y-2">
          <h2 className="font-heading text-xl font-semibold tracking-luxury uppercase text-white">
            Elysian Health
          </h2>
          <span className="text-[9px] tracking-luxuryWidest text-accent/80 uppercase block">
            Clinical Registry Initializing
          </span>
        </div>

        {/* Progress track */}
        <div className="w-48 h-[1px] bg-white/10 rounded-full overflow-hidden relative">
          <div 
            className="h-full bg-accent transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Progress text */}
        <span className="font-mono text-[9px] tracking-widest text-white/50">
          {progress}% SECURE LINKED
        </span>

      </div>
    </div>
  );
};
export default Preloader;
