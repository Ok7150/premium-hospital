import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, UserCheck, Activity, Award, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Stats: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // States for animated counters
  const [patients, setPatients] = useState(0);
  const [doctors, setDoctors] = useState(0);
  const [surgeries, setSurgeries] = useState(0);
  const [awards, setAwards] = useState(0);
  const [years, setYears] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Stagger card entry
      gsap.fromTo('.luxury-stat-card', 
        { opacity: 0, y: 50, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 1.4, 
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );

      // 2. Parallax background movement on scroll
      gsap.to('.parallax-glow-1', {
        y: -60,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
      
      gsap.to('.parallax-glow-2', {
        y: 60,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

      // 3. Count-up numbers via GSAP tween
      const statsObj = { p: 0, d: 0, s: 0, a: 0, y: 0 };
      gsap.to(statsObj, {
        p: 48500, // 48,500+ Patients Served
        d: 250,   // 250+ Elite Specialists
        s: 18400, // 18,400+ Successful surgeries
        a: 42,    // 42 International Awards
        y: 28,    // 28 Years of Excellence
        duration: 2.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none'
        },
        onUpdate: () => {
          setPatients(Math.floor(statsObj.p));
          setDoctors(Math.floor(statsObj.d));
          setSurgeries(Math.floor(statsObj.s));
          setAwards(Math.floor(statsObj.a));
          setYears(Math.floor(statsObj.y));
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const statsList = [
    {
      icon: <Users className="w-6 h-6 text-accent" />,
      value: patients.toLocaleString() + "+",
      label: "Patients Served",
      desc: "Delivering individualized recovery outcomes to global VIP and executive clients."
    },
    {
      icon: <UserCheck className="w-6 h-6 text-accent" />,
      value: doctors.toLocaleString() + "+",
      label: "Expert Doctors",
      desc: "Board-certified department chairs and clinical researchers from elite academic academies."
    },
    {
      icon: <Activity className="w-6 h-6 text-accent" />,
      value: surgeries.toLocaleString() + "+",
      label: "Successful Surgeries",
      desc: "Minimally invasive neuro, cardio, and robotic interventions with excellent recovery profiles."
    },
    {
      icon: <Award className="w-6 h-6 text-accent" />,
      value: awards.toString() + "+",
      label: "International Awards",
      desc: "Recognized globally for healthcare safety, surgical technology breakthroughs, and hospitality."
    },
    {
      icon: <Calendar className="w-6 h-6 text-accent" />,
      value: years.toString() + "+",
      label: "Years of Excellence",
      desc: "Twenty-eight years of pioneering medical innovation and private sovereign healthcare service."
    }
  ];

  return (
    <section 
      id="stats"
      ref={containerRef}
      className="py-24 md:py-32 bg-slate-50 relative overflow-hidden"
    >
      {/* Parallax Background Glowing Spheres */}
      <div className="parallax-glow-1 absolute top-[10%] left-[-5%] w-[35rem] h-[35rem] rounded-full bg-accent/5 filter blur-[120px] pointer-events-none" />
      <div className="parallax-glow-2 absolute bottom-[10%] right-[-5%] w-[35rem] h-[35rem] rounded-full bg-primary/5 filter blur-[120px] pointer-events-none" />

      {/* Grid line effect */}
      <div className="absolute inset-0 bg-[radial-gradient(#14213D_1px,transparent_1px)] [background-size:24px_24px] opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] tracking-luxuryWidest uppercase font-semibold text-accent mb-4 block">
            Clinical Legacy
          </span>
          <h2 className="text-3xl md:text-5xl font-heading text-secondary font-medium tracking-luxury leading-tight">
            Our Legacy in <span className="font-serif italic text-accent">Numbers</span>
          </h2>
          <div className="w-12 h-[1px] bg-accent/65 mx-auto mt-6" />
        </div>

        {/* Large Luxury Cards (5 Column Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8">
          {statsList.map((stat, idx) => (
            <div 
              key={idx}
              className="luxury-stat-card group relative p-8 rounded-3xl border border-white bg-white/60 backdrop-blur-premium shadow-premium hover:shadow-premiumHover transition-all duration-500 hover:-translate-y-1.5 overflow-hidden flex flex-col justify-between"
            >
              {/* Gold top hover line */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div>
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100/60 shadow-premium flex items-center justify-center mb-8 group-hover:bg-primary/5 transition-colors duration-500">
                  {stat.icon}
                </div>

                {/* Counter Value */}
                <div className="font-heading text-3xl sm:text-4xl font-semibold text-secondary tracking-luxury mb-2">
                  {stat.value}
                </div>

                {/* Counter Label */}
                <div className="font-body text-[10px] font-bold uppercase tracking-luxuryWidest text-accent-dark mb-4 block">
                  {stat.label}
                </div>
              </div>

              {/* Description */}
              <p className="font-body text-[11px] text-darkText/60 leading-relaxed mt-2 border-t border-slate-100/40 pt-4">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
export default Stats;
