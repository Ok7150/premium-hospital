import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, ZoomIn, Play, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  img: string;
  size: string; // control height ratio
  details: string;
  highlights: string[];
}

export const Sanctum: React.FC = () => {
  const [active360Id, setActive360Id] = useState<string | null>(null);
  const [panX, setPanX] = useState(50); // percentage for panorama alignment

  const containerRef = useRef<HTMLDivElement | null>(null);
  const colLeftRef = useRef<HTMLDivElement | null>(null);
  const colRightRef = useRef<HTMLDivElement | null>(null);

  // Drag-to-pan refs
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startPanX = useRef(50);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header entrance reveal
      gsap.fromTo('.sanctum-header',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          scrollTrigger: {
            trigger: '.sanctum-header',
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );

      // 2. Parallax columns scrolling effect for desktop (min-width: 1024px)
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
      if (isDesktop && colLeftRef.current && colRightRef.current) {
        // Left column drifts slightly up
        gsap.fromTo(colLeftRef.current,
          { y: 50 },
          {
            y: -50,
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );

        // Right column drifts slightly down
        gsap.fromTo(colRightRef.current,
          { y: -30 },
          {
            y: 30,
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      }

      // 3. Stagger reveal gallery items
      gsap.fromTo('.masonry-item',
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.masonry-grid',
            start: 'top 75%',
            toggleActions: 'play none none none'
          }
        }
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const galleryItems: GalleryItem[] = [
    {
      id: 'lobby',
      title: "The Grand Atrium",
      category: "Sanctuary Reception",
      img: "/images/lobby.png",
      size: "h-[320px] md:h-[450px]",
      details: "Triple-height structural glass lobby featuring direct-sunlight gardens, bio-filtering walls, and ambient acoustic dampening.",
      highlights: ["24/7 VIP Concierge", "Biophilic Air Purification", "Private Check-in Desks", "Acoustic Silence Zones"]
    },
    {
      id: 'suite',
      title: "The Sovereign Suite",
      category: "VIP Recovery Suite",
      img: "/images/suite.png",
      size: "h-[250px] md:h-[350px]",
      details: "Bespoke inpatient recovery rooms featuring five-star luxury linens, integrated wireless vitals telemetry, and custom circadian lighting.",
      highlights: ["Wireless Telemetry", "HEPA-14 Air Purification", "Fine Dining Room Service", "Private Guest Lounge"]
    },
    {
      id: 'theatre',
      title: "The Hybrid Operatory",
      category: "Robotic Surgery Centre",
      img: "/images/operating_theater.png",
      size: "h-[320px] md:h-[450px]",
      details: "State-of-the-art sterile hybrid operating theater equipped with Mako and da Vinci robotic assistance systems for micro-precision.",
      highlights: ["da Vinci Xi Robotic System", "Laminar Clean-Flow Air", "Intraoperative CT/MRI", "Satellite Medical Stream"]
    },
    {
      id: 'spa',
      title: "Hydrotherapy Gardens",
      category: "Restorative Spa & Wellness",
      img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600",
      size: "h-[250px] md:h-[350px]",
      details: "Thermal wellness pools, sensory deprivation therapies, and oxygen-enriched rest lounges designed to support active recovery cycles.",
      highlights: ["Post-Surgical Aqua Jets", "Sensory Deprivation Pools", "Hyperbaric Oxygen Chamber", "Circadian Rest Lounges"]
    }
  ];

  // Drag-to-pan handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = true;
    startX.current = e.clientX;
    startPanX.current = panX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    const diffX = e.clientX - startX.current;
    
    // We adjust drag speed relative to window width
    const viewportWidth = window.innerWidth || 1000;
    // Moving across half the screen width yields a full pan
    const sensitivity = (100 / (viewportWidth * 0.5));
    const deltaPan = diffX * sensitivity;
    
    let newPanX = startPanX.current - deltaPan;
    newPanX = Math.max(0, Math.min(100, newPanX));
    setPanX(newPanX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging.current) {
      isDragging.current = false;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch (err) {
        // Safe fallback if element is already unmounted or pointer capture lost
      }
    }
  };

  return (
    <section 
      id="sanctum"
      ref={containerRef}
      className="py-24 md:py-32 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="sanctum-header text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] tracking-luxuryWidest uppercase font-semibold text-accent mb-4 block">
            Virtual Sanctum
          </span>
          <h2 className="text-3xl md:text-5xl font-heading text-secondary font-medium tracking-luxury mb-6 leading-tight">
            Immersive <span className="font-serif italic text-accent">Hospital Tour</span>
          </h2>
          <div className="w-12 h-[1px] bg-accent/65 mx-auto mb-6" />
          <p className="font-body text-xs md:text-sm text-darkText/60 leading-relaxed max-w-xl mx-auto">
            Experience our JCI-accredited clinical spaces and premium hospitality sanctuaries. Explore the gallery or launch our interactive virtual tour.
          </p>
        </div>

        {/* 360° Hero Launch Button Card */}
        <div className="max-w-5xl mx-auto mb-16 rounded-3xl overflow-hidden border border-slate-100 shadow-premium relative h-[250px] md:h-[350px] group">
          <img 
            src="/images/lobby.png" 
            alt="Sanctum Lobby Panorama Cover" 
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-[1500ms]"
          />
          <div className="absolute inset-0 bg-secondary/35 group-hover:bg-secondary/45 transition-colors duration-500" />
          
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 text-white space-y-4">
            <div 
              className="w-16 h-16 rounded-full bg-accent text-secondary flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform duration-300 cursor-pointer" 
              onClick={() => {
                setPanX(50);
                setActive360Id('lobby');
              }}
            >
              <Play className="w-6 h-6 fill-current ml-1" />
            </div>
            
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-luxury font-bold text-accent-light flex items-center gap-1 justify-center">
                <Compass className="w-3.5 h-3.5" /> Interactive 360° Panoramic View
              </span>
              <h3 className="font-heading text-2xl md:text-3xl font-semibold tracking-luxury">
                Launch Virtual VR Tour
              </h3>
            </div>
          </div>
        </div>

        {/* Asymmetrical Masonry Grid */}
        <div className="masonry-grid grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-start">
          
          {/* Left Column (Parallax Ref) */}
          <div ref={colLeftRef} className="space-y-8 flex flex-col justify-start">
            {galleryItems.filter((_, idx) => idx % 2 === 0).map((item) => (
              <div 
                key={item.id}
                className="masonry-item group relative rounded-3xl border border-slate-100 bg-white shadow-premium overflow-hidden flex flex-col justify-between"
              >
                {/* Image Cover */}
                <div className={`relative ${item.size} overflow-hidden bg-slate-100`}>
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105"
                  />
                  {/* Subtle Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/65 via-transparent to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-500" />
                  
                  {/* Category and Title (Overlay bottom) */}
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="text-[8px] uppercase tracking-luxury font-bold text-accent-light block mb-1">
                      {item.category}
                    </span>
                    <h3 className="font-heading text-xl font-semibold tracking-luxury">
                      {item.title}
                    </h3>
                  </div>

                  {/* Zoom indicator on hover */}
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>

                {/* Description details */}
                <div className="p-6 border-t border-slate-100/60 flex flex-col justify-between flex-grow">
                  <div className="space-y-4 mb-6">
                    <p className="font-body text-xs text-darkText/60 leading-relaxed">
                      {item.details}
                    </p>
                    
                    {/* Department Highlights */}
                    <div className="space-y-2">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-accent">
                        Department Highlights
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {item.highlights.map((tag, tagIdx) => (
                          <span 
                            key={tagIdx} 
                            className="text-[9px] font-medium tracking-wide text-secondary bg-slate-50 border border-slate-100/80 px-2 py-0.5 rounded-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setPanX(50);
                      setActive360Id(item.id);
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-accent/40 hover:border-accent text-[10px] uppercase tracking-luxury font-bold text-secondary hover:bg-accent hover:text-secondary transition-all duration-300 cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    Explore 360° Space
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column (Parallax Ref Offset) */}
          <div ref={colRightRef} className="space-y-8 flex flex-col justify-start md:mt-12">
            {galleryItems.filter((_, idx) => idx % 2 !== 0).map((item) => (
              <div 
                key={item.id}
                className="masonry-item group relative rounded-3xl border border-slate-100 bg-white shadow-premium overflow-hidden flex flex-col justify-between"
              >
                {/* Image Cover */}
                <div className={`relative ${item.size} overflow-hidden bg-slate-100`}>
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/65 via-transparent to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-500" />
                  
                  {/* Category and Title */}
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="text-[8px] uppercase tracking-luxury font-bold text-accent-light block mb-1">
                      {item.category}
                    </span>
                    <h3 className="font-heading text-xl font-semibold tracking-luxury">
                      {item.title}
                    </h3>
                  </div>

                  {/* Zoom indicator on hover */}
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>

                {/* Description details */}
                <div className="p-6 border-t border-slate-100/60 flex flex-col justify-between flex-grow">
                  <div className="space-y-4 mb-6">
                    <p className="font-body text-xs text-darkText/60 leading-relaxed">
                      {item.details}
                    </p>
                    
                    {/* Department Highlights */}
                    <div className="space-y-2">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-accent">
                        Department Highlights
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {item.highlights.map((tag, tagIdx) => (
                          <span 
                            key={tagIdx} 
                            className="text-[9px] font-medium tracking-wide text-secondary bg-slate-50 border border-slate-100/80 px-2 py-0.5 rounded-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setPanX(50);
                      setActive360Id(item.id);
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-accent/40 hover:border-accent text-[10px] uppercase tracking-luxury font-bold text-secondary hover:bg-accent hover:text-secondary transition-all duration-300 cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    Explore 360° Space
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* 360° VR Panorama Modal Simulator */}
      <AnimatePresence>
        {active360Id && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-secondary-dark/95 flex items-center justify-center p-4 md:p-10"
            onClick={() => setActive360Id(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-6xl aspect-[21/9] rounded-3xl overflow-hidden bg-black shadow-2xl border border-white/15 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Wide angle panorama image scroll controller */}
              <div 
                className="w-full h-full cursor-ew-resize overflow-hidden relative select-none touch-none"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
              >
                <div 
                  className="absolute inset-0 transition-all duration-300 ease-out"
                  style={{ 
                    backgroundImage: `url("${galleryItems.find(item => item.id === active360Id)?.img || '/images/lobby.png'}")`, 
                    backgroundSize: 'cover',
                    backgroundPosition: `${panX}% center`,
                  }}
                />

                {/* Subtle dark layout vignette */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.5)_100%)] pointer-events-none" />

                {/* Environment Title Overlay (Top Left) */}
                <div className="absolute top-6 left-6 text-white pointer-events-none bg-secondary/80 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10 z-10">
                  <span className="text-[8px] uppercase tracking-luxury font-bold text-accent-light block mb-0.5">
                    Interactive VR Tour
                  </span>
                  <h4 className="font-heading text-base md:text-lg font-semibold tracking-luxury">
                    {galleryItems.find(item => item.id === active360Id)?.title}
                  </h4>
                </div>

                {/* VR Guidance overlay */}
                <div className="absolute bottom-6 left-6 bg-secondary/80 backdrop-blur-md px-4 py-2.5 rounded-full border border-white/10 pointer-events-none text-white text-[9px] uppercase tracking-luxury font-semibold flex items-center gap-2 z-10">
                  <Compass className="w-3.5 h-3.5 text-accent animate-spin" style={{ animationDuration: '6s' }} />
                  Drag or swipe horizontally to pan 360° space
                </div>

                {/* Room Selector Toolbar (Bottom Right) */}
                <div className="absolute bottom-6 right-6 bg-secondary/85 backdrop-blur-md p-1.5 rounded-full border border-white/10 flex items-center gap-1 shadow-lg z-10">
                  {galleryItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setPanX(50);
                        setActive360Id(item.id);
                      }}
                      className={`px-3 py-1.5 rounded-full text-[9px] uppercase tracking-wider font-bold transition-all duration-300 cursor-pointer ${
                        active360Id === item.id 
                          ? 'bg-accent text-secondary font-black' 
                          : 'text-white/70 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.title.replace("The ", "").replace(" Gardens", "")}
                    </button>
                  ))}
                </div>
              </div>

              {/* Close Button */}
              <button 
                onClick={() => setActive360Id(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/10 transition-colors cursor-pointer z-20"
                aria-label="Close panoramic view"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};
export default Sanctum;
