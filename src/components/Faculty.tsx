import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Briefcase, Award, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FacultyMember {
  name: string;
  role: string;
  img: string;
  qualification: string;
  experience: string;
  award: string;
  description: string;
}

export const Faculty: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Horizontal Scroll Trigger for Desktop screens (min-width: 1024px)
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;

      if (isDesktop && trackRef.current && containerRef.current) {
        const getScrollAmount = () => {
          if (!trackRef.current) return 0;
          // adding a small offset to ensure the last card has clearance
          return trackRef.current.scrollWidth - window.innerWidth + 120;
        };

        gsap.to(trackRef.current, {
          x: () => -getScrollAmount(),
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: () => `+=${getScrollAmount()}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
          }
        });

        // Portrait zoom reveal triggers
        gsap.utils.toArray('.fac-portrait-reveal').forEach((img: any) => {
          gsap.fromTo(img,
            { scale: 1.15, filter: 'grayscale(100%) brightness(0.8)' },
            {
              scale: 1,
              filter: 'grayscale(0%) brightness(1.0)',
              duration: 1.5,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: img,
                containerAnimation: gsap.globalTimeline, // reference the pin timeline
                start: 'left right-=100',
                toggleActions: 'play none none none'
              }
            }
          );
        });
      } else {
        // Mobile vertical reveal triggers
        gsap.fromTo('.fac-card-vertical',
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.fac-grid-mobile',
              start: 'top 80%',
              toggleActions: 'play none none none'
            }
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const facultyList: FacultyMember[] = [
    {
      name: "Dr. Helena Vance, MD, PhD",
      role: "Chair, Robotic Neurosurgery",
      img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600",
      qualification: "Harvard Medical School & PhD from Johns Hopkins",
      experience: "24 Years of Neurosurgical Leadership",
      award: "Global Neuro-Pioneer Innovation Award 2025",
      description: "Pioneered real-time synapse navigation mapping for micro-invasive tumor resections."
    },
    {
      name: "Dr. Richard Caldwell, MD, FACC",
      role: "Director, Cardiovascular Sciences",
      img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600",
      qualification: "Johns Hopkins University School of Medicine",
      experience: "20 Years in Advanced Interventional Cardiology",
      award: "American Heart Association Excellence Laureate",
      description: "Led the clinical design of bio-absorbable drug-eluting vascular scaffolds."
    },
    {
      name: "Dr. Evelyn Sterling, PhD",
      role: "Chair, Precision Genomics",
      img: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=600",
      qualification: "Stanford University School of Medicine",
      experience: "18 Years of DNA Sequencing & Telomeric Research",
      award: "NIH Genomic Frontier Laureate 2024",
      description: "Discovered two key regulatory epigenetic pathways correlating with longevity."
    },
    {
      name: "Dr. Marcus Thorne, MD",
      role: "Director, Longevity & Cellular Medicine",
      img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600",
      qualification: "University of Oxford Clinical Medicine",
      experience: "22 Years of Regenerative Medicine Expertise",
      award: "International Senolytics Pioneer Medallion",
      description: "Clinical developer of personalized NAD+ and peptide infusion regeneration cycles."
    },
    {
      name: "Dr. Alistair Ross, MD, FRCS",
      role: "Chair, Orthopedic Surgery",
      img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600",
      qualification: "Edinburgh Royal College of Surgeons Fellowship",
      experience: "19 Years in Advanced Robotic Joint Replacement",
      award: "Royal Joint Innovation Golden Prize",
      description: "Pioneered patient-specific 3D printed titanium knee and hip replacement grafts."
    },
    {
      name: "Dr. Clara Fontaine, MD",
      role: "Chief, Pediatrics",
      img: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=600",
      qualification: "Yale School of Medicine (Pediatrics)",
      experience: "16 Years in Developmental & Pediatric Care",
      award: "Pediatric Academic Excellence Award 2024",
      description: "Pioneered low-dose radiation imaging protocols and sensory-friendly clinical environments."
    },
    {
      name: "Dr. Julian Sterling, MD, PhD",
      role: "Chair, Gastroenterology",
      img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600",
      qualification: "Stanford University School of Medicine (GI)",
      experience: "19 Years in Digestive Pathology Research",
      award: "American Gastroenterological Research Prize",
      description: "Discovered microbiome biomarkers linking gut lining health to longevity curves."
    },
    {
      name: "Dr. Arthur Pendelton, MD",
      role: "Chief, Pulmonology",
      img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600",
      qualification: "University of Oxford School of Medicine",
      experience: "21 Years in Pulmonary & Thoracic Recovery",
      award: "Thoracic Health Innovation Medallion",
      description: "Developed targeted bronchial thermoplasty and automated aerosol diagnostics."
    }
  ];

  const handleScrollToBooking = () => {
    const target = document.querySelector('#booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="faculty"
      ref={containerRef}
      className="relative bg-white overflow-hidden lg:h-screen lg:flex lg:items-center"
    >
      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-[-10%] w-[35rem] h-[35rem] rounded-full bg-accent/5 filter blur-[120px] pointer-events-none" />

      {/* Main Wrapper */}
      <div className="w-full py-24 lg:py-0">
        
        {/* DESKTOP STICKY SCROLL PANEL (lg:block) */}
        <div className="hidden lg:flex flex-col w-full h-full justify-center">
          {/* Horizontal scroll track */}
          <div 
            ref={trackRef}
            className="flex items-center gap-10 px-24 pb-8 whitespace-nowrap"
            style={{ width: 'fit-content' }}
          >
            {/* Title Cover Slide */}
            <div className="w-[420px] shrink-0 flex flex-col justify-center pr-12 whitespace-normal mr-4">
              <span className="text-[10px] tracking-luxuryWidest uppercase font-semibold text-accent mb-4 block">
                Eminent Faculty
              </span>
              <h2 className="text-4xl md:text-5xl font-heading text-secondary font-medium tracking-luxury leading-tight">
                Led by World-Renowned <br />
                <span className="font-serif italic text-accent">Clinical Pioneers</span>
              </h2>
              <div className="w-12 h-[1px] bg-accent/65 mt-6 mb-8" />
              <p className="font-body text-xs text-darkText/60 leading-relaxed max-w-sm">
                Our department chairs comprise internationally recognized surgeons and researchers dedicated to your restorative health.
              </p>
              <div className="flex items-center gap-2 mt-8 text-[10px] font-bold text-accent-dark tracking-luxury uppercase">
                <span>Scroll to explore profiles</span>
                <ArrowRight className="w-3.5 h-3.5 animate-pulse" />
              </div>
            </div>

            {facultyList.map((doc, idx) => (
              <div 
                key={idx}
                className="w-[440px] rounded-3xl border border-slate-100 bg-white shadow-premium p-5 inline-block shrink-0 transition-transform duration-500 hover:-translate-y-1 hover:shadow-premiumHover group"
              >
                {/* Magazine Portrait Cover */}
                <div className="relative h-[210px] rounded-2xl overflow-hidden bg-slate-100 mb-5">
                  <img 
                    src={doc.img} 
                    alt={doc.name} 
                    className="fac-portrait-reveal w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-60" />
                  
                  {/* Doctor Title tag */}
                  <div className="absolute bottom-5 left-5 right-5">
                    <span className="text-[9px] font-bold tracking-luxuryWidest text-accent-light uppercase block mb-0.5">
                      {doc.role}
                    </span>
                    <h3 className="font-heading text-xl font-semibold text-white tracking-luxury">
                      {doc.name}
                    </h3>
                  </div>
                </div>

                {/* Qualification & Experience */}
                <div className="space-y-3.5 text-xs select-text">
                  
                  {/* Credentials */}
                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[8px] uppercase tracking-luxury font-bold text-slate-400 block mb-0.5">
                        Academic Qualification
                      </span>
                      <span className="font-body text-[10px] text-darkText/80 font-medium whitespace-normal">
                        {doc.qualification}
                      </span>
                    </div>
                  </div>

                  {/* Experience */}
                  <div className="flex items-start gap-3">
                    <Briefcase className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[8px] uppercase tracking-luxury font-bold text-slate-400 block mb-0.5">
                        Clinical Experience
                      </span>
                      <span className="font-body text-[10px] text-darkText/80 font-medium">
                        {doc.experience}
                      </span>
                    </div>
                  </div>

                  {/* Awards */}
                  <div className="flex items-start gap-3">
                    <Award className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[8px] uppercase tracking-luxury font-bold text-slate-400 block mb-0.5">
                        Global Distinctions
                      </span>
                      <span className="font-body text-[10px] text-darkText/80 font-medium whitespace-normal">
                        {doc.award}
                      </span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-slate-100/80 pt-3.5 mt-1.5 flex items-center justify-between">
                    <p className="font-body text-[9px] text-darkText/50 italic whitespace-normal max-w-[240px]">
                      "{doc.description}"
                    </p>
                    
                    <button
                      onClick={handleScrollToBooking}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-accent/35 text-secondary hover:bg-accent hover:text-secondary text-[9px] font-bold tracking-luxury uppercase transition-all duration-300 shadow-sm cursor-pointer"
                    >
                      <span>Consult</span>
                      <ArrowRight className="w-2.5 h-2.5" />
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MOBILE GRID VIEW (lg:hidden) */}
        <div className="lg:hidden px-6">
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-[10px] tracking-luxuryWidest uppercase font-semibold text-accent mb-4 block">
              Eminent Faculty
            </span>
            <h2 className="text-3xl font-heading text-secondary font-medium tracking-luxury leading-tight">
              Led by World-Renowned <span className="font-serif italic text-accent">Clinical Pioneers</span>
            </h2>
            <div className="w-12 h-[1px] bg-accent/65 mx-auto mt-6" />
          </div>

          {/* Grid List */}
          <div className="fac-grid-mobile grid grid-cols-1 md:grid-cols-2 gap-8">
            {facultyList.map((doc, idx) => (
              <div 
                key={idx}
                className="fac-card-vertical rounded-2xl border border-slate-100 bg-white shadow-premium p-5 flex flex-col justify-between group"
              >
                {/* Image */}
                <div className="relative h-[260px] rounded-xl overflow-hidden bg-slate-100 mb-5">
                  <img 
                    src={doc.img} 
                    alt={doc.name} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-60" />
                  
                  {/* Doctor Title tag */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[8px] font-bold tracking-luxuryWidest text-accent-light uppercase block mb-0.5">
                      {doc.role}
                    </span>
                    <h3 className="font-heading text-xl font-semibold text-white tracking-luxury">
                      {doc.name}
                    </h3>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-3.5 text-xs">
                  <div className="flex items-start gap-2.5">
                    <GraduationCap className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[8px] uppercase tracking-luxury font-bold text-slate-400 block mb-0.5">
                        Qualification
                      </span>
                      <span className="font-body text-[10px] text-darkText/75 leading-tight block">
                        {doc.qualification}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Briefcase className="w-4.5 h-4.5 text-accent shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[8px] uppercase tracking-luxury font-bold text-slate-400 block mb-0.5">
                        Experience
                      </span>
                      <span className="font-body text-[10px] text-darkText/75 leading-tight block">
                        {doc.experience}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Award className="w-4.5 h-4.5 text-accent shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[8px] uppercase tracking-luxury font-bold text-slate-400 block mb-0.5">
                        Awards
                      </span>
                      <span className="font-body text-[10px] text-darkText/75 leading-tight block">
                        {doc.award}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-slate-50 pt-3 mt-1 flex items-center justify-between">
                    <p className="font-body text-[9px] text-darkText/50 italic max-w-[180px]">
                      "{doc.description}"
                    </p>
                    <button
                      onClick={handleScrollToBooking}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-accent/35 text-secondary text-[9px] font-bold tracking-luxury uppercase transition-all"
                    >
                      <span>Consult</span>
                      <ArrowRight className="w-2.5 h-2.5" />
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
export default Faculty;
