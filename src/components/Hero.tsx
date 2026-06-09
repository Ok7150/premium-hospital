import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Phone, Calendar, ArrowRight, Sparkles, User, FileText, ChevronDown } from 'lucide-react';
import ThreeCanvas from './ThreeCanvas';

interface HeroProps {
  onContactClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onContactClick }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const textContainerRef = useRef<HTMLDivElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);

  // Stats values
  const [diagnosticsVal, setDiagnosticsVal] = useState(0);
  const [nurseVal, setNurseVal] = useState(0);
  const [waitVal, setWaitVal] = useState(10); // Counts down to 0 or up to 0

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Video zoom on entry
      if (videoRef.current) {
        gsap.fromTo(videoRef.current,
          { scale: 1.15, filter: 'blur(4px) brightness(0.4)' },
          { scale: 1.0, filter: 'blur(0px) brightness(0.4)', duration: 2.5, ease: 'power2.out' }
        );
      }

      // 2. Text reveal from bottom
      const textChildren = textContainerRef.current?.children;
      if (textChildren) {
        gsap.fromTo(Array.from(textChildren),
          { opacity: 0, y: 50 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 1.4, 
            stagger: 0.15, 
            ease: 'power4.out',
            delay: 0.2
          }
        );
      }

      // 3. Floating glassmorphic card entrance & float loop
      if (cardRef.current) {
        // Entrance
        gsap.fromTo(cardRef.current,
          { opacity: 0, x: 60, scale: 0.95 },
          { opacity: 1, x: 0, scale: 1.0, duration: 1.6, ease: 'power3.out', delay: 0.5 }
        );

        // Continuous gentle floating animation
        gsap.to(cardRef.current, {
          y: '+=10',
          rotation: '+=0.8',
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: 'power1.easeInOut'
        });
      }

      // 4. stats entry and number counter animation
      if (statsRef.current) {
        gsap.fromTo(statsRef.current.children,
          { opacity: 0, y: 30 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 1.2, 
            stagger: 0.15, 
            ease: 'power3.out', 
            delay: 0.8,
            onComplete: () => {
              // Trigger state counters
              const counters = { d: 0, n: 0, w: 15 };
              
              // Diagnostic Precision Counter (up to 99.9)
              gsap.to(counters, {
                d: 99.9,
                duration: 2.0,
                ease: 'power1.out',
                onUpdate: () => setDiagnosticsVal(parseFloat(counters.d.toFixed(1)))
              });

              // Nurse-to-Patient Counter (up to 1)
              gsap.to(counters, {
                n: 1,
                duration: 1.5,
                ease: 'power2.out',
                onUpdate: () => setNurseVal(Math.floor(counters.n))
              });

              // Wait Times Counter (down to 0)
              gsap.to(counters, {
                w: 0,
                duration: 1.8,
                ease: 'power2.out',
                onUpdate: () => setWaitVal(Math.floor(counters.w))
              });
            }
          }
        );
      }

      // 5. Magnetic Hover Effect on Main CTAs
      const magneticButtons = document.querySelectorAll('.magnetic-btn');
      magneticButtons.forEach((btn: any) => {
        btn.addEventListener('mousemove', (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          gsap.to(btn, {
            x: x * 0.35,
            y: y * 0.35,
            duration: 0.3,
            ease: 'power2.out'
          });
        });

        btn.addEventListener('mouseleave', () => {
          gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: 'elastic.out(1, 0.3)'
          });
        });
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onContactClick();
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-24 pb-20 overflow-hidden px-6 md:px-12 bg-secondary-dark select-none"
    >
      {/* Background Cinematic Hospital Video Loop */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 scale-105"
        poster="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1920"
      >
        <source 
          src="https://player.vimeo.com/external/459389137.sd.mp4?s=89e3fa4d67c05b191e4590fcd61c6b3e70cd3d04&profile_id=165&oauth2_token_id=57447761" 
          type="video/mp4" 
        />
        {/* Fallback source */}
        <source 
          src="https://assets.mixkit.co/videos/preview/mixkit-modern-hospital-lobby-hallway-with-doctors-and-patients-40220-large.mp4" 
          type="video/mp4" 
        />
      </video>

      {/* Three.js 3D DNA Helix background */}
      <ThreeCanvas />

      {/* Luxury Dark Radial/Linear Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-secondary-dark via-secondary/90 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-secondary-dark via-transparent to-transparent z-10" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none z-10 opacity-30" />

      {/* Main Content Grid */}
      <div className="relative z-20 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Heading, Subhead, and CTAs */}
        <div ref={textContainerRef} className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Excellence Label */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/20 bg-accent/5 backdrop-blur-md mb-6">
            <Sparkles className="w-3.5 h-3.5 text-accent animate-pulse" />
            <span className="text-[9px] tracking-luxuryWidest uppercase font-semibold text-accent-light">
              Joint Commission International Gold Standard
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading text-white font-medium leading-[1.15] tracking-luxury mb-6">
            Healthcare Without <br />
            <span className="font-serif italic text-accent">Compromise</span>
          </h1>

          {/* Subheadline */}
          <p className="text-white/75 font-body text-xs sm:text-sm md:text-base max-w-xl leading-relaxed tracking-wide mb-10">
            Delivering world-class medical care with advanced technology, expert specialists, and compassionate treatment. Elysian Health is tailored for discerning individuals seeking medical excellence.
          </p>

          {/* Interactive Actions */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <button
              onClick={onContactClick}
              className="magnetic-btn group relative flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-accent hover:bg-accent-light text-secondary font-semibold text-xs tracking-luxury uppercase transition-all duration-500 shadow-md hover:shadow-premiumHover"
            >
              <span>Book Appointment</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={() => {
                const target = document.querySelector('#emergency');
                if (target) {
                  target.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="magnetic-btn flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-white/25 hover:border-red-500 bg-white/5 hover:bg-red-500/10 text-white hover:text-red-400 font-semibold text-xs tracking-luxury uppercase transition-all duration-500 cursor-pointer"
            >
              <Phone className="w-4 h-4 text-accent group-hover:text-red-400" />
              <span>Emergency Hotline</span>
            </button>
          </div>
        </div>

        {/* Right Column: Floating Glassmorphic Appointment Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div
            ref={cardRef}
            className="w-full max-w-[380px] rounded-3xl border border-white/10 bg-white/5 backdrop-blur-premium p-6 sm:p-8 shadow-premium shadow-glass"
          >
            {/* Card Header */}
            <div className="mb-6 text-center lg:text-left">
              <span className="text-[9px] tracking-luxuryWidest uppercase font-bold text-accent block mb-1">
                Private Consultation
              </span>
              <h3 className="font-heading text-xl font-semibold text-white tracking-luxury">
                Direct Appointment Inquiry
              </h3>
            </div>

            {/* Quick Intake Form */}
            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-4 h-4 text-white/45" />
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl font-body text-xs text-white placeholder-white/40 focus:outline-none focus:border-accent focus:bg-white/10 transition-colors"
                />
              </div>

              <div className="relative">
                <FileText className="absolute left-3.5 top-3.5 w-4 h-4 text-white/45" />
                <select
                  required
                  className="w-full pl-10 pr-4 py-3 bg-secondary border border-white/10 rounded-xl font-body text-xs text-white/80 focus:outline-none focus:border-accent transition-colors"
                >
                  <option value="longevity">Cellular Longevity & Anti-Age</option>
                  <option value="oncology">Precision Oncology</option>
                  <option value="neuro">Robotic Neurosurgery</option>
                  <option value="cardio">Cardiovascular Sciences</option>
                  <option value="general">Executive Health Panels</option>
                </select>
              </div>

              <div className="relative">
                <Calendar className="absolute left-3.5 top-3.5 w-4 h-4 text-white/45" />
                <input
                  type="date"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl font-body text-xs text-white focus:outline-none focus:border-accent focus:bg-white/10 transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-accent hover:bg-accent-light text-secondary font-bold text-xs tracking-luxury uppercase transition-all duration-500 shadow-md hover:shadow-premiumHover"
              >
                Inquire Access
              </button>

              <span className="text-[8px] text-white/40 font-body text-center block pt-2">
                🛡️ Submissions are encrypted under absolute medical discretion
              </span>
            </form>
          </div>
        </div>

      </div>

      {/* Floating Statistics Counters (Anchored bottom) */}
      <div 
        ref={statsRef}
        className="absolute bottom-16 left-6 right-6 lg:left-12 lg:right-12 z-20 grid grid-cols-3 gap-4 md:gap-8 max-w-4xl"
      >
        <div className="flex flex-col border-l border-white/10 pl-4">
          <span className="font-heading text-2xl md:text-3xl font-bold text-white tracking-luxury">
            {diagnosticsVal}%
          </span>
          <span className="text-[8px] sm:text-[9px] tracking-luxuryWidest uppercase text-white/45">
            Diagnostics Precision
          </span>
        </div>

        <div className="flex flex-col border-l border-white/10 pl-4">
          <span className="font-heading text-2xl md:text-3xl font-bold text-white tracking-luxury">
            {nurseVal}:{nurseVal}
          </span>
          <span className="text-[8px] sm:text-[9px] tracking-luxuryWidest uppercase text-white/45">
            Nurse to Patient Ratio
          </span>
        </div>

        <div className="flex flex-col border-l border-white/10 pl-4">
          <span className="font-heading text-2xl md:text-3xl font-bold text-white tracking-luxury">
            {waitVal} Min
          </span>
          <span className="text-[8px] sm:text-[9px] tracking-luxuryWidest uppercase text-white/45">
            Clinical wait target
          </span>
        </div>
      </div>

      {/* Downward Page Scroll Indicator */}
      <div 
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer z-20"
        onClick={() => {
          const statsSec = document.getElementById('stats');
          if (statsSec) statsSec.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <ChevronDown className="w-4 h-4 text-white/45 animate-bounce" />
      </div>
    </section>
  );
};
export default Hero;
