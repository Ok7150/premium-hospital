import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, Eye, Monitor, Dna, Activity } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface TechItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  sub: string;
  desc: string;
  spec: string;
  diagram: React.ReactNode;
}

export const Tech: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header entrance
      gsap.fromTo('.tech-header',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          scrollTrigger: {
            trigger: '.tech-header',
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );

      // 2. Staggered card entrance
      gsap.fromTo('.tech-card',
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.4,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.tech-grid',
            start: 'top 75%',
            toggleActions: 'play none none none'
          }
        }
      );

      // 3. Parallax scroll for background spheres
      gsap.to('.tech-bg-glow', {
        y: -100,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const technologies: TechItem[] = [
    {
      id: 'robotic',
      icon: <Cpu className="w-6 h-6 text-accent" />,
      title: "Robotic Surgery",
      sub: "da Vinci Xi Sub-Millimeter Telemetry",
      desc: "Perform microscopic surgical resections with high precision. Incorporates active tremour filtration, custom haptic feedback, and real-time intraoperative anatomical mapping.",
      spec: "0.1mm robotic hand precision coefficient",
      diagram: (
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-accent/20 fill-none stroke-1">
          <circle cx="50" cy="50" r="35" strokeDasharray="4,4" />
          <line x1="50" y1="5" x2="50" y2="95" />
          <line x1="5" y1="50" x2="95" y2="50" />
          <polygon points="50,20 80,50 50,80 20,50" className="animate-[pulse_4s_infinite]" />
        </svg>
      )
    },
    {
      id: 'ai-diag',
      icon: <Activity className="w-6 h-6 text-accent" />,
      title: "AI Diagnostics",
      sub: "Predictive Neural Pathology Screening",
      desc: "Deep learning models that analyze clinical scans, genomics transcripts, and cardiovascular telemetry to identify potential anomalies before they manifest physically.",
      spec: "Predictive early anomaly classification",
      diagram: (
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-accent/20 fill-none stroke-1">
          <circle cx="20" cy="50" r="6" />
          <circle cx="50" cy="25" r="6" />
          <circle cx="50" cy="75" r="6" />
          <circle cx="80" cy="50" r="6" />
          <line x1="26" y1="50" x2="44" y2="28" />
          <line x1="26" y1="50" x2="44" y2="72" />
          <line x1="56" y1="28" x2="74" y2="47" />
          <line x1="56" y1="72" x2="74" y2="53" />
        </svg>
      )
    },
    {
      id: 'imaging',
      icon: <Eye className="w-6 h-6 text-accent" />,
      title: "Advanced Imaging",
      sub: "7T Structural MRI & Spectral CT Scan",
      desc: "Full structural visualization utilizing ultra-high magnetic field 7T MRI and low-dose Spectral CT scans. Maps vascular systems and cerebral tissue with high clarity.",
      spec: "7-Tesla magnetic structural mapping",
      diagram: (
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-accent/20 fill-none stroke-1">
          <circle cx="50" cy="50" r="40" />
          <circle cx="50" cy="50" r="25" />
          <circle cx="50" cy="50" r="10" />
          <path d="M10 50 A 40 40 0 0 1 90 50" className="animate-[spin_10s_linear_infinite] origin-center" />
        </svg>
      )
    },
    {
      id: 'icu',
      icon: <Monitor className="w-6 h-6 text-accent" />,
      title: "Smart ICU",
      sub: "Continuous Multi-Parameter Telemetry",
      desc: "Recovery suites linked to clinical telemetry. Monitors cardiorespiratory rhythms and metabolic indicators without invasive attachments, transmitting data directly to your coordinator.",
      spec: "Instant coordinator emergency telemetry",
      diagram: (
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-accent/20 fill-none stroke-1">
          <path d="M5 50 L25 50 L35 20 L45 80 L55 50 L75 50 L82 40 L90 50 L95 50" className="stroke-accent/40 animate-[dash_2.5s_linear_infinite]" strokeDasharray="100" strokeDashoffset="100" />
          <style>{`
            @keyframes dash {
              to { strokeDashoffset: 0; }
            }
          `}</style>
        </svg>
      )
    },
    {
      id: 'precision',
      icon: <Dna className="w-6 h-6 text-accent" />,
      title: "Precision Medicine",
      sub: "Genomic Sequencing & Custom Infusions",
      desc: "Custom therapies formulated according to your genomic sequencing. We design personalized immune booster infusions and senolytic sequences targeting cellular bio-age targets.",
      spec: "Genomic custom formulated therapies",
      diagram: (
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-accent/20 fill-none stroke-1">
          <path d="M20,20 Q35,50 50,20 T80,20" />
          <path d="M20,80 Q35,50 50,80 T80,80" />
          <line x1="27" y1="31" x2="27" y2="69" />
          <line x1="42" y1="28" x2="42" y2="72" />
          <line x1="58" y1="28" x2="58" y2="72" />
          <line x1="73" y1="31" x2="73" y2="69" />
        </svg>
      )
    }
  ];

  return (
    <section 
      id="technology"
      ref={containerRef}
      className="py-24 md:py-32 bg-secondary-dark relative overflow-hidden"
    >
      {/* Parallax Background Glowing Orbs */}
      <div className="tech-bg-glow absolute top-[20%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-accent/5 filter blur-[120px] pointer-events-none" />
      <div className="tech-bg-glow absolute bottom-[10%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-primary/10 filter blur-[120px] pointer-events-none" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none opacity-45 z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="tech-header text-center max-w-3xl mx-auto mb-24">
          <span className="text-[10px] tracking-luxuryWidest uppercase font-semibold text-accent mb-4 block">
            Futuristic Healthcare
          </span>
          <h2 className="text-3xl md:text-5xl font-heading text-white font-medium tracking-luxury mb-6 leading-tight">
            Cutting-Edge <span className="font-serif italic text-accent">Clinical Technology</span>
          </h2>
          <div className="w-12 h-[1px] bg-accent/65 mx-auto mb-6" />
          <p className="font-body text-xs md:text-sm text-white/55 leading-relaxed max-w-xl mx-auto">
            Experience clinical care driven by robotic surgical arms, predictive artificial intelligence, and non-invasive continuous telemetry monitoring.
          </p>
        </div>

        {/* 5 Card Flex/Grid Container */}
        <div className="tech-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8">
          {technologies.map((tech) => (
            <div 
              key={tech.id}
              className="tech-card group relative rounded-3xl border border-white/5 bg-white/5 backdrop-blur-premium p-6 shadow-premium hover:shadow-premiumHover hover:-translate-y-1.5 transition-all duration-500 overflow-hidden flex flex-col justify-between min-h-[360px]"
            >
              {/* Glowing hover accent border */}
              <div className="absolute inset-0 rounded-3xl border border-accent/0 group-hover:border-accent/20 transition-colors duration-500 pointer-events-none" />
              
              {/* Animated Blueprint Background on hover */}
              <div className="absolute right-[-20px] bottom-[-20px] w-40 h-40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0">
                {tech.diagram}
              </div>

              <div className="relative z-10 space-y-6">
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-colors duration-500 shadow-sm">
                  {tech.icon}
                </div>

                <div className="space-y-2">
                  <h3 className="font-heading text-lg font-semibold text-white group-hover:text-accent transition-colors duration-300">
                    {tech.title}
                  </h3>
                  <p className="font-body text-[9px] font-bold tracking-luxury uppercase text-accent-light">
                    {tech.sub}
                  </p>
                </div>

                <p className="font-body text-[11px] text-white/55 leading-relaxed">
                  {tech.desc}
                </p>
              </div>

              {/* Specification badge */}
              <div className="relative z-10 border-t border-white/5 pt-4 mt-6">
                <span className="text-[8px] uppercase tracking-luxury font-bold text-white/35 block mb-1">
                  System Telemetry Spec
                </span>
                <span className="font-body text-[9px] font-semibold text-accent-light">
                  {tech.spec}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
export default Tech;
