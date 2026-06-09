import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Calendar, Plane, UserCheck, Activity } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface JourneyStep {
  num: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  concierge: string;
}

export const Journey: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo('.journey-header',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          scrollTrigger: {
            trigger: '.journey-header',
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Line progress animation
      gsap.fromTo('.journey-line-progress',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.journey-timeline',
            start: 'top 60%',
            end: 'bottom 60%',
            scrub: true
          }
        }
      );

      // Step cards fade-in
      const steps = gsap.utils.toArray('.journey-step');
      steps.forEach((step: any, idx) => {
        gsap.fromTo(step,
          { opacity: 0, x: idx % 2 === 0 ? -40 : 40 },
          {
            opacity: 1,
            x: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 80%',
              toggleActions: 'play none none none'
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const steps: JourneyStep[] = [
    {
      num: "01",
      icon: <Calendar className="w-5 h-5 text-accent" />,
      title: "Confidential Inquiry & Intake",
      desc: "Reach out via our secure, encrypted digital line or direct counselor. We perform a preliminary medical intake, coordinate with your local primary physician, and design a custom consultation schedule.",
      concierge: "Encrypted communications & direct coordinator assignment."
    },
    {
      num: "02",
      icon: <Plane className="w-5 h-5 text-accent" />,
      title: "Private Transport & Logistics",
      desc: "Elysian coordinates all transfer logistics. Whether arriving via commercial first-class, private jet charter, or ground limousine, our transportation team coordinates smooth border security clearance and secure arrivals.",
      concierge: "Helicopter transfer arrangements & private security escort options."
    },
    {
      num: "03",
      icon: <UserCheck className="w-5 h-5 text-accent" />,
      title: "Dedicated Care Board Meeting",
      desc: "Upon arrival, settle into your suite and meet your personal Board of Care. Led by your specialist department chair, a dedicated nutritionist, recovery coordinator, and personal butler align on your precise recovery plan.",
      concierge: "Custom meal planning & dedicated butler briefing."
    },
    {
      num: "04",
      icon: <Activity className="w-5 h-5 text-accent" />,
      title: "Precision Restorative Cycle",
      desc: "Undergo diagnostic procedures, robotics treatments, or longevity infusions in our private clinic. Recovery happens in your quiet, soundproof suite, utilizing cellular optimization techniques to maximize recovery speeds.",
      concierge: "Daily cellular therapy updates & private wellness sessions."
    },
    {
      num: "05",
      icon: <ShieldCheck className="w-5 h-5 text-accent" />,
      title: "Remote Telemetry & Continuum",
      desc: "Discharge from Elysian is not the end of care. We equip you with high-end, non-invasive home monitoring devices that securely feed physiological telemetry to your clinic coordinator, ensuring seamless remote recovery support.",
      concierge: "Wearable telemetry config & remote follow-up calendars."
    }
  ];

  return (
    <section 
      id="journey"
      ref={containerRef}
      className="py-24 md:py-32 bg-slate-50 relative overflow-hidden"
    >
      {/* Background radial gradient */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-primary/5 filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="journey-header text-center max-w-3xl mx-auto mb-24">
          <span className="text-[10px] tracking-luxuryWidest uppercase font-semibold text-accent mb-4 block">
            Bespoke Concierge
          </span>
          <h2 className="text-3xl md:text-5xl font-heading text-secondary font-medium tracking-luxury mb-6 leading-tight">
            The Sovereign <span className="font-serif italic text-accent">Patient Journey</span>
          </h2>
          <div className="w-12 h-[1px] bg-accent/65 mx-auto mb-6" />
          <p className="font-body text-xs md:text-sm text-darkText/60 leading-relaxed max-w-xl mx-auto">
            From the initial confidential inquiry to your post-discharge monitoring, we provide a unified, seamless medical and hospitality experience.
          </p>
        </div>

        {/* Timeline */}
        <div className="journey-timeline relative max-w-4xl mx-auto">
          {/* Central Connecting Line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-[1px] bg-slate-200 -translate-x-1/2" />
          {/* GSAP Progress Line */}
          <div className="journey-line-progress absolute left-6 lg:left-1/2 top-0 bottom-0 w-[1px] bg-accent -translate-x-1/2 origin-top scale-y-0" />

          {/* Steps List */}
          <div className="space-y-16">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={idx}
                  className={`journey-step flex flex-col lg:flex-row items-start lg:items-center relative ${
                    isEven ? '' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Glowing Node Button */}
                  <div className="absolute left-6 lg:left-1/2 top-1.5 lg:top-1/2 w-4 h-4 rounded-full bg-accent border-4 border-white shadow-md -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center">
                    <div className="w-1 h-1 rounded-full bg-secondary" />
                  </div>

                  {/* Content Container (Spacer for horizontal symmetry) */}
                  <div className="hidden lg:block lg:w-1/2" />

                  {/* Step Card */}
                  <div className="w-full lg:w-[45%] pl-12 lg:pl-0">
                    <div className="p-8 rounded-2xl bg-white border border-slate-100 shadow-premium hover:shadow-premiumHover transition-shadow duration-500 relative group">
                      
                      {/* Gold step counter */}
                      <span className="absolute top-6 right-8 font-heading text-3xl font-bold text-accent/20 italic select-none">
                        {step.num}
                      </span>

                      {/* Header */}
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-9 h-9 rounded-lg bg-primary/5 border border-primary/5 flex items-center justify-center shrink-0">
                          {step.icon}
                        </div>
                        <h3 className="font-heading text-lg font-semibold text-secondary">
                          {step.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="font-body text-xs text-darkText/60 leading-relaxed mb-5">
                        {step.desc}
                      </p>

                      {/* Concierge Highlight */}
                      <div className="border-t border-slate-50 pt-4 mt-2">
                        <span className="text-[8px] uppercase tracking-luxury font-bold text-slate-400 block mb-1">
                          Concierge Standard
                        </span>
                        <span className="font-body text-[10px] text-accent-dark font-medium leading-tight">
                          {step.concierge}
                        </span>
                      </div>
                      
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
export default Journey;
