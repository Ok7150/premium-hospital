import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star, Play, Shield, Award, Smile } from 'lucide-react';

interface Testimonial {
  text: string;
  author: string;
  title: string;
  location: string;
  videoUrl: string;
  poster: string;
}

export const Testimonials: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const testimonials: Testimonial[] = [
    {
      text: "The absolute standard of clinical discretion. Elysian Health coordinated my transfer from Geneva, and within hours of arrival, I felt I was in a secure sanctuary rather than a hospital. The surgical execution was flawless, and the personal nursing attention was unlike anything I have experienced globally.",
      author: "E. M. V.",
      title: "Senior Sovereign Diplomat",
      location: "European Union Council",
      videoUrl: "https://player.vimeo.com/external/403842624.sd.mp4?s=d07ce9ef42f6fbf7b0ff41d4dd4b5a33118cf945&profile_id=165&oauth2_token_id=57447761", // Stock video loop
      poster: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    },
    {
      text: "As a technology executive, I value precision above all. The diagnostic capabilities at Elysian, especially the 7T MRI and whole-genome sequencing profiles, allowed my team to formulate a longevity plan that resolved cardiovascular risks before they could ever manifest. The attention to detail is truly peerless.",
      author: "H. L. Thorne",
      title: "Founding Partner",
      location: "San Francisco Venture Capital",
      videoUrl: "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3ccee5d36c97807d9d06ee29f43067df1&profile_id=165&oauth2_token_id=57447761",
      poster: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
    },
    {
      text: "A masterclass in medical hospitality. My neurosurgical recovery suite felt like a five-star hotel retreat. The absolute silence, the high-end air filtration, and the dedicated butler pantry made recovery feel restorative and quiet. My deepest gratitude to Dr. Helena Vance and the entire nursing board.",
      author: "Countess Charlotte S.",
      title: "Executive Director",
      location: "London Arts Endowment",
      videoUrl: "https://player.vimeo.com/external/434045526.sd.mp4?s=c27d2ab2033bc6f0ab22cfd653ae857b29a24443&profile_id=165&oauth2_token_id=57447761",
      poster: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400"
    }
  ];

  // Auto scroll effect
  useEffect(() => {
    if (isVideoPlaying) return; // Pause auto-rotation when video modal is open
    const interval = setInterval(() => {
      setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 8000); // 8 seconds per slide
    return () => clearInterval(interval);
  }, [isVideoPlaying, testimonials.length]);

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[index];

  return (
    <section 
      id="testimonials"
      className="py-24 md:py-32 bg-white relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-[10%] w-[35rem] h-[35rem] rounded-full bg-accent/5 filter blur-[120px] pointer-events-none glow-pulse" />
      <div className="absolute bottom-10 right-[10%] w-[35rem] h-[35rem] rounded-full bg-primary/5 filter blur-[120px] pointer-events-none glow-pulse" style={{ animationDelay: '-3s' }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Success Metrics & Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-[10px] tracking-luxuryWidest uppercase font-bold text-accent mb-4 block">
                Patient Chronicles
              </span>
              <h2 className="text-3xl md:text-5xl font-heading text-secondary font-medium tracking-luxury leading-tight">
                Reflections of <br />
                <span className="font-serif italic text-accent">Restorative Care</span>
              </h2>
              <div className="w-12 h-[1px] bg-accent/65 mt-6 mb-8" />
              <p className="font-body text-xs md:text-sm text-darkText/60 leading-relaxed max-w-sm">
                Each letter represents a verified outcome of recovery under absolute privacy guidelines.
              </p>
            </div>

            {/* Performance metrics list */}
            <div className="space-y-5">
              <div className="flex items-center gap-4 border-l border-slate-100 pl-4">
                <Smile className="w-5 h-5 text-accent shrink-0" />
                <div>
                  <h4 className="font-heading text-lg font-semibold text-secondary leading-tight">99.2%</h4>
                  <p className="font-body text-[9px] uppercase tracking-luxury font-bold text-slate-400">Clinical recovery satisfaction</p>
                </div>
              </div>

              <div className="flex items-center gap-4 border-l border-slate-100 pl-4">
                <Shield className="w-5 h-5 text-accent shrink-0" />
                <div>
                  <h4 className="font-heading text-lg font-semibold text-secondary leading-tight">100%</h4>
                  <p className="font-body text-[9px] uppercase tracking-luxury font-bold text-slate-400">Non-Disclosure confidentiality</p>
                </div>
              </div>

              <div className="flex items-center gap-4 border-l border-slate-100 pl-4">
                <Award className="w-5 h-5 text-accent shrink-0" />
                <div>
                  <h4 className="font-heading text-lg font-semibold text-secondary leading-tight">98.6%</h4>
                  <p className="font-body text-[9px] uppercase tracking-luxury font-bold text-slate-400">Global concierge logistics score</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Glassmorphic Testimonial Carousel */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl border border-slate-100 bg-slate-50/60 backdrop-blur-premium p-8 md:p-10 shadow-premium">
              
              {/* Large quote mark */}
              <div className="absolute top-6 left-8 text-accent/15">
                <Quote className="w-14 h-14" />
              </div>

              <div className="min-h-[300px] flex flex-col justify-between relative z-10">
                
                {/* Auto Switcher wrapper */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.98, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: -10 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="space-y-6"
                  >
                    {/* Stars and header */}
                    <div className="flex items-center gap-1.5 text-accent">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>

                    {/* Quotation text */}
                    <p className="font-heading text-lg md:text-xl text-secondary/90 leading-relaxed font-light italic">
                      "{current.text}"
                    </p>

                    {/* Video Testimonial Thumbnail (Integrated) */}
                    <div className="relative h-[120px] rounded-xl overflow-hidden border border-slate-100 shadow-sm flex items-center bg-slate-100 group cursor-pointer" onClick={() => setIsVideoPlaying(true)}>
                      <video
                        loop
                        muted
                        autoPlay
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-102 transition-transform duration-700"
                        src={current.videoUrl}
                      />
                      <div className="absolute inset-0 bg-secondary/35 group-hover:bg-secondary/45 transition-colors duration-300" />
                      
                      <div className="relative z-10 pl-5 flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-full bg-accent text-secondary flex items-center justify-center shadow group-hover:scale-110 transition-transform duration-300">
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        </div>
                        <div>
                          <span className="text-[9px] uppercase tracking-luxury font-bold text-accent-light block">
                            Press Play
                          </span>
                          <span className="font-body text-[10px] font-bold text-white uppercase tracking-wider">
                            Watch Confidential Video Interview
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Author specs */}
                    <div className="flex items-center justify-between border-t border-slate-200/50 pt-5 mt-2">
                      <div className="space-y-0.5">
                        <h4 className="font-heading text-sm font-semibold text-secondary tracking-luxury">
                          {current.author}
                        </h4>
                        <p className="font-body text-[9px] uppercase tracking-luxuryWidest text-slate-400 font-bold">
                          {current.title} &bull; {current.location}
                        </p>
                      </div>
                    </div>

                  </motion.div>
                </AnimatePresence>

                {/* Left/Right controls */}
                <div className="flex items-center gap-3 mt-8 self-end">
                  <button 
                    onClick={handlePrev}
                    className="w-9 h-9 rounded-full border border-slate-150 bg-white shadow-premium hover:border-accent hover:text-accent transition-colors flex items-center justify-center cursor-pointer"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="w-4.5 h-4.5" />
                  </button>

                  <div className="flex items-center gap-1.5 px-1">
                    {testimonials.map((_, i) => (
                      <button 
                        key={i} 
                        onClick={() => setIndex(i)}
                        className={`h-1 rounded-full transition-all duration-300 ${
                          index === i ? 'w-5 bg-accent' : 'w-2 bg-slate-200'
                        }`}
                        aria-label={`Go to testimonial ${i + 1}`}
                      />
                    ))}
                  </div>

                  <button 
                    onClick={handleNext}
                    className="w-9 h-9 rounded-full border border-slate-150 bg-white shadow-premium hover:border-accent hover:text-accent transition-colors flex items-center justify-center cursor-pointer"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="w-4.5 h-4.5" />
                  </button>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Video Modal Overlay Player */}
      <AnimatePresence>
        {isVideoPlaying && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-secondary-dark/95 flex items-center justify-center p-6"
            onClick={() => setIsVideoPlaying(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl aspect-video rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Actual playing video */}
              <video
                controls
                autoPlay
                playsInline
                className="w-full h-full object-cover"
                src={current.videoUrl}
              />
              {/* Close helper button */}
              <button 
                onClick={() => setIsVideoPlaying(false)}
                className="absolute top-4 right-4 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-[10px] uppercase font-bold tracking-widest border border-white/10 transition-colors"
              >
                Close Video
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};
export default Testimonials;
