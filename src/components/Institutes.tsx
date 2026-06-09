import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Brain, 
  Heart, 
  Bone, 
  Target, 
  Baby, 
  Wind, 
  HeartPulse, 
  ChevronRight, 
  Zap, 
  Award,
  Stethoscope
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Specialization {
  id: string;
  icon: React.ReactNode;
  name: string;
  sub: string;
  description: string;
  chair: string;
  chairTitle: string;
  innovations: string[];
  equipment: string[];
  gradient: string;
}

export const Institutes: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal header
      gsap.fromTo('.inst-header',
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          scrollTrigger: {
            trigger: '.inst-header',
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Reveal card grid
      gsap.fromTo('.inst-card-wrap',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.inst-grid',
            start: 'top 75%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const specializations: Specialization[] = [
    {
      id: 'cardio',
      icon: <Heart className="w-8 h-8 text-accent" />,
      name: "Cardiology",
      sub: "Heart & Vascular Institute",
      description: "Pioneering minimally invasive endovascular catheterization, synthetic heart valve engineering, and AI-driven arterial plaque screening.",
      chair: "Dr. Richard Caldwell, MD, FACC",
      chairTitle: "Harvard Medical School Alum",
      innovations: ["Bio-absorbable Coronary Scaffolds", "AI Plaque Volumetric Profiling"],
      equipment: ["Siemens Artis Pheno Cath Lab", "3D Echocardiography"],
      gradient: "from-blue-500/5 via-primary/5 to-transparent"
    },
    {
      id: 'neuro',
      icon: <Brain className="w-8 h-8 text-accent" />,
      name: "Neurology",
      sub: "Department of Brain & Spinal Health",
      description: "Advanced neurological treatments utilizing robotic stereotactic navigation, micro-invasive laser ablation, and real-time intraoperative MRI guidance.",
      chair: "Dr. Helena Vance, MD, PhD",
      chairTitle: "Former Director of Neurosurgery, Johns Hopkins",
      innovations: ["Robotic Micro-Suturing", "Focused Ultrasound Ablation"],
      equipment: ["DaVinci Surgical System XI", "7T Neuro-Navigation MRI"],
      gradient: "from-indigo-500/5 via-primary/5 to-transparent"
    },
    {
      id: 'ortho',
      icon: <Bone className="w-8 h-8 text-accent" />,
      name: "Orthopedics",
      sub: "Joint Replacement & Musculoskeletal Spine",
      description: "Customized 3D-printed titanium joint replacements, regenerative cartilage therapies, and microscopic spinal disc decompression.",
      chair: "Dr. Alistair Ross, MD, FRCS",
      chairTitle: "Former Orthopedic Chief, Edinburgh Royal",
      innovations: ["3D Patient-Specific Implants", "Cartilage Stem Cell Grafting"],
      equipment: ["Mako SmartRobotics System", "EOS Low-Dose Imaging Scan"],
      gradient: "from-teal-500/5 via-primary/5 to-transparent"
    },
    {
      id: 'oncology',
      icon: <Target className="w-8 h-8 text-accent" />,
      name: "Oncology",
      sub: "Center for Personalized Cancer Care",
      description: "Next-generation genetic typing and tailored tumor immunotherapy. We design custom treatment cocktails targeting specific cellular mutations.",
      chair: "Dr. Evelyn Sterling, PhD",
      chairTitle: "NIH Research Laureate & Genomics Expert",
      innovations: ["CAR-T Cell Therapy Custom Formulation", "Liquid Biopsy Early Detection"],
      equipment: ["MRI-Guided Linear Accelerator", "Illumina Gene Sequencer"],
      gradient: "from-rose-500/5 via-primary/5 to-transparent"
    },
    {
      id: 'pediatrics',
      icon: <Baby className="w-8 h-8 text-accent" />,
      name: "Pediatrics",
      sub: "VIP Children's Medical Sanctuary",
      description: "Premium pediatric care offering specialized neonatal monitoring, pediatric cardiology, and gentle diagnostic imaging in a soundproof family environment.",
      chair: "Dr. Clara Fontaine, MD",
      chairTitle: "Yale Pediatric Academy Alum",
      innovations: ["Micro-dose Radiation Diagnostics", "Neonatal Synaptic Mapping"],
      equipment: ["Sensory-Optimized MRI Suite", "Micro-Telemetry Incubators"],
      gradient: "from-amber-500/5 via-primary/5 to-transparent"
    },
    {
      id: 'gastro',
      icon: <Stethoscope className="w-8 h-8 text-accent" />,
      name: "Gastroenterology",
      sub: "Digestive & Metabiome Clinic",
      description: "Advanced microbiome analysis, micro-capsule endoscopy, and laser-assisted resection of gastrointestinal lesions.",
      chair: "Dr. Julian Sterling, MD, PhD",
      chairTitle: "Director of Gastro Research, Stanford Alum",
      innovations: ["Capsule Metabiome Profiling", "Endoscopic Submucosal Resection"],
      equipment: ["PillCam SB3 Endoscopy Capsule", "High-Definition GI Ultrasound"],
      gradient: "from-emerald-500/5 via-primary/5 to-transparent"
    },
    {
      id: 'pulmonology',
      icon: <Wind className="w-8 h-8 text-accent" />,
      name: "Pulmonology",
      sub: "Respiratory & Thoracic Sanctuary",
      description: "State-of-the-art diagnostics for interstitial lung disease, bronchial thermoplasty for severe asthma, and personalized oxygen recovery regimes.",
      chair: "Dr. Arthur Pendelton, MD",
      chairTitle: "Lung Health Board Chair, Oxford Alum",
      innovations: ["Bronchial Thermoplasty", "Molecular Aerosol Diagnostics"],
      equipment: ["Ion Endobronchial Robotic System", "Sensormedics Plethysmography"],
      gradient: "from-cyan-500/5 via-primary/5 to-transparent"
    },
    {
      id: 'emergency',
      icon: <HeartPulse className="w-8 h-8 text-accent" />,
      name: "Emergency Care",
      sub: "Sovereign Trauma & Critical Suite",
      description: "Immediate, 1-on-1 private critical trauma care. Directly integrated with our rooftop heliport, providing rapid diagnostic screening and immediate OR transfers.",
      chair: "Dr. Marcus Thorne, MD",
      chairTitle: "Director of Critical Medicine, ABIM Certified",
      innovations: ["Immediate OR Board Intake", "Rapid Multiplex Bio-Diagnostic Panels"],
      equipment: ["Rooftop Helipad Trauma Elevator", "Rapid-Scan Mobile CT Unit"],
      gradient: "from-red-500/5 via-primary/5 to-transparent"
    }
  ];

  const handleToggle = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Custom 3D tilt hover state handler
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, cardElement: HTMLDivElement) => {
    const rect = cardElement.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xRotation = ((y - rect.height / 2) / rect.height) * -12; // tilt limit
    const yRotation = ((x - rect.width / 2) / rect.width) * 12;

    cardElement.style.transform = `perspective(1000px) rotateX(${xRotation}deg) rotateY(${yRotation}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = (cardElement: HTMLDivElement) => {
    cardElement.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <section 
      id="institutes"
      ref={containerRef}
      className="py-24 md:py-32 bg-slate-50 relative overflow-hidden"
    >
      {/* Visual background glows */}
      <div className="absolute top-1/4 left-[-15%] w-[35rem] h-[35rem] rounded-full bg-primary/5 filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-[-15%] w-[35rem] h-[35rem] rounded-full bg-accent/5 filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="inst-header text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] tracking-luxuryWidest uppercase font-semibold text-accent mb-4 block">
            Specialized Care
          </span>
          <h2 className="text-3xl md:text-5xl font-heading text-secondary font-medium tracking-luxury mb-6 leading-tight">
            Elite Clinical <span className="font-serif italic text-accent">Specialties</span>
          </h2>
          <div className="w-12 h-[1px] bg-accent/65 mx-auto mb-6" />
          <p className="font-body text-xs md:text-sm text-darkText/60 leading-relaxed max-w-xl mx-auto">
            Combining pioneering academic medicine with advanced therapeutic technologies, strictly limiting patient intake to provide bespoke care of unmatched depth.
          </p>
        </div>

        {/* 8 Card Grid */}
        <div className="inst-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {specializations.map((spec) => {
            const isExpanded = expandedId === spec.id;
            let cardRefLocal: HTMLDivElement | null = null;
            
            return (
              <div 
                key={spec.id}
                ref={(el) => { cardRefLocal = el; }}
                onMouseMove={(e) => cardRefLocal && handleMouseMove(e, cardRefLocal)}
                onMouseLeave={() => cardRefLocal && handleMouseLeave(cardRefLocal)}
                onClick={() => handleToggle(spec.id)}
                style={{ transition: 'transform 0.15s ease-out, box-shadow 0.3s ease' }}
                className="inst-card-wrap rounded-2xl bg-white border border-slate-100 shadow-premium hover:shadow-premiumHover overflow-hidden cursor-pointer select-none group flex flex-col justify-between min-h-[300px]"
              >
                {/* Visual Top Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${spec.gradient} opacity-60 z-0 pointer-events-none`} />

                {/* Card Content */}
                <div className="p-8 relative z-10 flex flex-col justify-between h-full flex-grow">
                  
                  {/* Top Header */}
                  <div>
                    {/* Large Icon Container */}
                    <div className="w-14 h-14 rounded-xl bg-white border border-slate-100 flex items-center justify-center mb-6 group-hover:bg-primary/5 transition-colors duration-500 shadow-sm">
                      {spec.icon}
                    </div>

                    <h3 className="font-heading text-lg font-semibold text-secondary group-hover:text-accent transition-colors duration-300">
                      {spec.name}
                    </h3>
                    <p className="font-body text-[9px] font-bold tracking-luxury uppercase text-accent-dark/80 mt-1">
                      {spec.sub}
                    </p>
                  </div>

                  {/* Bottom Text & Trigger */}
                  <div className="mt-8 pt-4 border-t border-slate-100/60 flex items-center justify-between text-[11px] font-bold text-secondary uppercase tracking-luxury group-hover:text-accent transition-colors">
                    <span>{isExpanded ? 'Hide Details' : 'Details'}</span>
                    <motion.div
                      animate={{ rotate: isExpanded ? 90 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-accent" />
                    </motion.div>
                  </div>

                </div>

                {/* Expanded Drawer Pane */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="border-t border-slate-100 bg-slate-50/70 p-6 relative z-10 w-full text-xs space-y-4"
                      onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inner details
                    >
                      <div>
                        <span className="text-[9px] tracking-luxury uppercase font-bold text-accent-dark block mb-1">
                          Clinical Focus
                        </span>
                        <p className="font-body text-[11px] text-darkText/75 leading-relaxed">
                          {spec.description}
                        </p>
                      </div>

                      <div className="p-3.5 rounded-xl bg-white border border-slate-100/60 shadow-sm">
                        <span className="text-[8px] uppercase tracking-luxury font-bold text-slate-400 block mb-0.5">
                          Department Chair
                        </span>
                        <h4 className="font-heading text-[12px] font-bold text-secondary">
                          {spec.chair}
                        </h4>
                        <p className="font-body text-[9px] text-darkText/50">
                          {spec.chairTitle}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-2">
                        <div>
                          <span className="text-[8px] uppercase tracking-luxury font-bold text-accent-dark block mb-1.5 flex items-center gap-1">
                            <Zap className="w-3 h-3 text-accent" /> Innovations
                          </span>
                          <ul className="space-y-1">
                            {spec.innovations.map((item, idx) => (
                              <li key={idx} className="font-body text-[10px] text-darkText/60 flex items-center gap-1.5">
                                <div className="w-1 h-1 rounded-full bg-accent" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <span className="text-[8px] uppercase tracking-luxury font-bold text-accent-dark block mb-1.5 flex items-center gap-1">
                            <Award className="w-3 h-3 text-accent" /> Key Tech
                          </span>
                          <ul className="space-y-1">
                            {spec.equipment.map((item, idx) => (
                              <li key={idx} className="font-body text-[10px] text-darkText/60 flex items-center gap-1.5">
                                <div className="w-1 h-1 rounded-full bg-primary" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
export default Institutes;
