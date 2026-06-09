import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldAlert, Award, Hotel, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Pillars: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline reveal
      gsap.fromTo('.pillars-header',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          scrollTrigger: {
            trigger: '.pillars-header',
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Cards reveal
      gsap.fromTo('.pillar-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.4,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.pillars-grid',
            start: 'top 75%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const pillars = [
    {
      icon: <Award className="w-6 h-6 text-accent" />,
      title: "Clinical Eminence",
      desc: "Our physicians comprise internationally recognized department chairs and pioneering clinical researchers from leading global academies."
    },
    {
      icon: <Heart className="w-6 h-6 text-accent" />,
      title: "Precision Medicine & Longevity",
      desc: "Proactive genomic screening, full-sequence DNA mapping, and deep cellular analysis designed to prolong your active vitality."
    },
    {
      icon: <Hotel className="w-6 h-6 text-accent" />,
      title: "Restorative Sanctuary",
      desc: "An acoustic and visual retreat. Soundproof architectural suites featuring premium linens, clean-air filtration, and natural landscaping."
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-accent" />,
      title: "Sovereign Discretion",
      desc: "A medical haven designed for absolute privacy. From secure direct garage arrivals to customized NDA protocols and VIP logistics."
    }
  ];

  return (
    <section 
      id="pillars" 
      ref={containerRef}
      className="py-24 md:py-32 bg-white relative overflow-hidden"
    >
      {/* Aesthetic ambient gradient */}
      <div className="absolute top-[30%] right-[-10%] w-[30rem] h-[30rem] rounded-full bg-accent/5 filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="pillars-header text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] tracking-luxuryWidest uppercase font-semibold text-accent mb-4 block">
            Our Philosophy
          </span>
          <h2 className="text-3xl md:text-5xl font-heading text-secondary font-medium tracking-luxury mb-6 leading-tight">
            An Uncompromising Union of <br />
            <span className="font-serif italic text-accent">Clinical Rigor</span> & Sovereign Care
          </h2>
          <div className="w-12 h-[1px] bg-accent/65 mx-auto mb-6" />
          <p className="font-body text-xs md:text-sm text-darkText/60 leading-relaxed max-w-xl mx-auto">
            Elysian Health reimagines the medical journey. We remove the stress of clinical environments by nesting world-class medical science within an atmosphere of absolute luxury.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="pillars-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, idx) => (
            <div 
              key={idx}
              className="pillar-card group relative p-8 rounded-2xl bg-white border border-slate-100 shadow-premium hover:shadow-premiumHover transition-all duration-500 hover:-translate-y-1 overflow-hidden"
            >
              {/* Gold top accent line on hover */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              {/* Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-surface-light border border-slate-100 flex items-center justify-center mb-6 group-hover:bg-primary/5 transition-colors duration-500">
                {pillar.icon}
              </div>

              {/* Title */}
              <h3 className="font-heading text-lg font-semibold text-secondary mb-4 group-hover:text-accent transition-colors duration-300">
                {pillar.title}
              </h3>

              {/* Description */}
              <p className="font-body text-xs text-darkText/60 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Pillars;
