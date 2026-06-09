import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Brain, Heart, Activity, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface SystemDetail {
  id: string;
  name: string;
  tagline: string;
  description: string;
  procedures: string[];
  clinics: string[];
  efficiency: string;
}

export const BodyExplorer: React.FC = () => {
  const [activeSystem, setActiveSystem] = useState<string>('brain');
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo('.explorer-header',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          scrollTrigger: {
            trigger: '.explorer-header',
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Section container reveal
      gsap.fromTo('.explorer-body',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.explorer-body',
            start: 'top 75%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const systems: Record<string, SystemDetail> = {
    brain: {
      id: 'brain',
      name: "Neurological & Synaptic Care",
      tagline: "Ultra-precise neurological mapping and restorative therapies.",
      description: "Treating complex brain and spinal conditions using high-resolution nerve telemetry and advanced navigation lasers to achieve microscopic surgical safety.",
      procedures: ["Robotic Deep Brain Stimulation", "MR-Guided Focused Ultrasound", "Spinal Cord Micro-Decompression"],
      clinics: ["Center for Cognitive Restoratives", "Elite Neuro-Oncology Suite"],
      efficiency: "99.4% precision rate under micro-guidance navigation"
    },
    heart: {
      id: 'heart',
      name: "Cardiovascular & Vascular Resiliency",
      tagline: "Preserving vascular flexibility and arterial health.",
      description: "Preventative and interventional cardiac solutions that map lipid deposits at the molecular level, ensuring early detection and mitigation of cardiovascular incidents.",
      procedures: ["AI-Assisted Coronary Profiling", "Minimally Invasive Catheter Valvuloplasty", "Laser-Assisted Endovascular Ablation"],
      clinics: ["Bespoke Valvular Laboratory", "Advanced Electro-Physiology Center"],
      efficiency: "Immediate catheter lab availability for urgent care"
    },
    genomics: {
      id: 'genomics',
      name: "Genomic & Epigenetic Longevity",
      tagline: "Optimizing vital pathways at the cellular level.",
      description: "Targeting aging mechanisms by utilizing advanced clinical genomics, telomeric analysis, and custom molecular infusions that activate cellular self-repair mechanisms.",
      procedures: ["Whole Genome Sequence Splicing Diagnostics", "Telomere Preservation Protocols", "Personalized NAD+ & Peptide Infusion Cycles"],
      clinics: ["Institute of Cellular Longevity", "Executive Genetic Diagnostics Center"],
      efficiency: "Tailored longevity programs backed by NIH-level sequencing labs"
    }
  };

  const current = systems[activeSystem];

  return (
    <section 
      id="explorer"
      ref={containerRef}
      className="py-24 md:py-32 bg-white relative overflow-hidden"
    >
      {/* Decorative SVG grid in background */}
      <div className="absolute inset-0 bg-[radial-gradient(#0D3B66_1px,transparent_1px)] [background-size:32px_32px] opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="explorer-header text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] tracking-luxuryWidest uppercase font-semibold text-accent mb-4 block">
            Interactive Diagnostics
          </span>
          <h2 className="text-3xl md:text-5xl font-heading text-secondary font-medium tracking-luxury mb-6 leading-tight">
            Explore Our <span className="font-serif italic text-accent">Clinical Focus</span> Areas
          </h2>
          <div className="w-12 h-[1px] bg-accent/65 mx-auto mb-6" />
          <p className="font-body text-xs md:text-sm text-darkText/60 leading-relaxed max-w-xl mx-auto">
            Interact with the map of primary systems to learn about Elysian's specialized medical interventions.
          </p>
        </div>

        {/* Explorer Content */}
        <div className="explorer-body grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center max-w-5xl mx-auto">
          
          {/* Left Side: Dynamic Anatomical Map */}
          <div className="lg:col-span-5 flex justify-center bg-slate-50 border border-slate-100 rounded-3xl p-8 relative min-h-[400px]">
            {/* Ambient glows behind SVG */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-accent/5 rounded-3xl" />
            
            {/* Futuristic SVG Diagram representing body nodes */}
            <svg viewBox="0 0 200 400" className="w-full max-w-[220px] h-auto relative z-10">
              {/* Human abstract shape outline */}
              <path 
                d="M100 40 C112 40 120 48 120 60 C120 72 112 80 100 80 C88 80 80 72 80 60 C80 48 88 40 100 40 Z M100 80 C60 90 50 140 50 220 L65 220 L65 380 L90 380 L90 280 L110 280 L110 380 L135 380 L135 220 L150 220 C150 140 140 90 100 80 Z" 
                fill="none" 
                stroke="#14213D" 
                strokeWidth="1.5" 
                strokeOpacity="0.08"
              />
              
              {/* Spine connection lines */}
              <line x1="100" y1="80" x2="100" y2="280" stroke="#0D3B66" strokeWidth="0.8" strokeDasharray="3,3" strokeOpacity="0.3" />

              {/* BRAIN SYSTEM NODE */}
              <g 
                className="cursor-pointer" 
                onClick={() => setActiveSystem('brain')}
              >
                <circle cx="100" cy="60" r="14" fill={activeSystem === 'brain' ? 'rgba(212, 175, 55, 0.1)' : 'transparent'} className="transition-all duration-300" />
                <circle cx="100" cy="60" r="4" fill={activeSystem === 'brain' ? '#D4AF37' : '#0D3B66'} className="transition-all duration-300" />
                {activeSystem === 'brain' && (
                  <circle cx="100" cy="60" r="10" fill="none" stroke="#D4AF37" strokeWidth="1" className="animate-[ping_2s_infinite]" />
                )}
                <path d="M92 60 Q100 52 108 60" fill="none" stroke={activeSystem === 'brain' ? '#D4AF37' : '#0D3B66'} strokeWidth="1" strokeOpacity="0.6" />
              </g>

              {/* HEART SYSTEM NODE */}
              <g 
                className="cursor-pointer" 
                onClick={() => setActiveSystem('heart')}
              >
                <circle cx="100" cy="115" r="14" fill={activeSystem === 'heart' ? 'rgba(212, 175, 55, 0.1)' : 'transparent'} className="transition-all duration-300" />
                <circle cx="100" cy="115" r="4" fill={activeSystem === 'heart' ? '#D4AF37' : '#0D3B66'} className="transition-all duration-300" />
                {activeSystem === 'heart' && (
                  <circle cx="100" cy="115" r="10" fill="none" stroke="#D4AF37" strokeWidth="1" className="animate-[ping_2s_infinite]" />
                )}
                {/* Visual blood vessels branches */}
                <path d="M100 115 L80 105 M100 115 L120 125 M100 115 L90 140" fill="none" stroke={activeSystem === 'heart' ? '#D4AF37' : '#0D3B66'} strokeWidth="0.8" strokeOpacity="0.4" />
              </g>

              {/* GENOMIC / CELLULAR NODE (lower trunk / DNA area) */}
              <g 
                className="cursor-pointer" 
                onClick={() => setActiveSystem('genomics')}
              >
                <circle cx="100" cy="190" r="14" fill={activeSystem === 'genomics' ? 'rgba(212, 175, 55, 0.1)' : 'transparent'} className="transition-all duration-300" />
                <circle cx="100" cy="190" r="4" fill={activeSystem === 'genomics' ? '#D4AF37' : '#0D3B66'} className="transition-all duration-300" />
                {activeSystem === 'genomics' && (
                  <circle cx="100" cy="190" r="10" fill="none" stroke="#D4AF37" strokeWidth="1" className="animate-[ping_2s_infinite]" />
                )}
                {/* DNA spiral lines representing genomics */}
                <path d="M85 180 Q100 190 115 180 M85 200 Q100 190 115 200" fill="none" stroke={activeSystem === 'genomics' ? '#D4AF37' : '#0D3B66'} strokeWidth="0.8" strokeOpacity="0.4" />
              </g>
            </svg>
            
            {/* System Hotspot Indicators */}
            <div className="absolute top-4 left-4 flex flex-col gap-2.5">
              <button 
                onClick={() => setActiveSystem('brain')}
                className={`px-3 py-1 rounded-full text-[9px] uppercase tracking-luxury font-bold transition-all border flex items-center gap-1.5 ${
                  activeSystem === 'brain' 
                    ? 'bg-accent/10 border-accent text-accent-dark' 
                    : 'bg-white border-slate-100 text-slate-500 hover:border-slate-300'
                }`}
              >
                <Brain className="w-3 h-3" /> Brain & Spine
              </button>
              <button 
                onClick={() => setActiveSystem('heart')}
                className={`px-3 py-1 rounded-full text-[9px] uppercase tracking-luxury font-bold transition-all border flex items-center gap-1.5 ${
                  activeSystem === 'heart' 
                    ? 'bg-accent/10 border-accent text-accent-dark' 
                    : 'bg-white border-slate-100 text-slate-500 hover:border-slate-300'
                }`}
              >
                <Heart className="w-3 h-3" /> Heart & Vascular
              </button>
              <button 
                onClick={() => setActiveSystem('genomics')}
                className={`px-3 py-1 rounded-full text-[9px] uppercase tracking-luxury font-bold transition-all border flex items-center gap-1.5 ${
                  activeSystem === 'genomics' 
                    ? 'bg-accent/10 border-accent text-accent-dark' 
                    : 'bg-white border-slate-100 text-slate-500 hover:border-slate-300'
                }`}
              >
                <Activity className="w-3 h-3" /> Genomic & Bio-Age
              </button>
            </div>
          </div>

          {/* Right Side: Detail Panel */}
          <div className="lg:col-span-7 flex flex-col justify-center min-h-[380px]">
            <span className="text-[10px] tracking-luxury uppercase font-bold text-accent-dark mb-2 block">
              Active Selection
            </span>
            <h3 className="font-heading text-2xl md:text-3xl font-semibold text-secondary mb-3 tracking-luxury">
              {current.name}
            </h3>
            <p className="font-body text-xs font-semibold text-accent-dark italic mb-6">
              "{current.tagline}"
            </p>
            <p className="font-body text-xs md:text-sm text-darkText/60 leading-relaxed mb-8">
              {current.description}
            </p>

            {/* List of Procedures */}
            <div className="space-y-3 mb-8">
              <span className="text-[9px] uppercase tracking-luxury font-bold text-slate-400 block mb-2">
                Premier Interventions
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {current.procedures.map((proc, key) => (
                  <div key={key} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                    <span className="font-body text-xs text-secondary font-medium">
                      {proc}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Efficiency Highlight */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 animate-ping" />
              <span className="font-body text-[10px] font-semibold text-secondary uppercase tracking-luxury">
                {current.efficiency}
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
export default BodyExplorer;
