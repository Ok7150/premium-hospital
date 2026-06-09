import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, ShieldAlert, Truck, Clock, Activity, MapPin, Radio, Sparkles } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export const Emergency: React.FC = () => {
  const [ambulanceForm, setAmbulanceForm] = useState({
    location: '',
    severity: 'cardiac'
  });
  const [ambulanceLoading, setAmbulanceLoading] = useState(false);
  const [ambulanceDispatched, setAmbulanceDispatched] = useState(false);
  const [dispatchRef, setDispatchRef] = useState('');
  const [dispatchEta, setDispatchEta] = useState(0);

  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackLoading, setCallbackLoading] = useState(false);
  const [callbackRequested, setCallbackRequested] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [timerActive, setTimerActive] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);

  // Countdown timer for voice link callback
  useEffect(() => {
    let interval: any = null;
    if (timerActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft(prev => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0) {
      setTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [timerActive, secondsLeft]);

  // GSAP animations for reveals and pulse loops
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered scroll reveal
      gsap.fromTo('.emergency-reveal',
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Radar pulse waves looping infinitely
      gsap.to('.pulse-ring', {
        scale: 2.2,
        opacity: 0,
        duration: 2.2,
        repeat: -1,
        ease: 'power1.out',
        stagger: 0.7
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleAmbulanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ambulanceForm.location) {
      alert("Please specify a location coordinates/residence.");
      return;
    }
    setAmbulanceLoading(true);
    // Simulate premium dispatch API verification
    setTimeout(() => {
      setDispatchRef(`ICU-${Math.floor(Math.random() * 800) + 100}`);
      setDispatchEta(parseFloat((Math.random() * 4 + 4).toFixed(1)));
      setAmbulanceDispatched(true);
      setAmbulanceLoading(false);
    }, 1200);
  };

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!callbackPhone) return;
    setCallbackLoading(true);
    // Simulate priority satellite connection trace
    setTimeout(() => {
      setSecondsLeft(60);
      setTimerActive(true);
      setCallbackRequested(true);
      setCallbackLoading(false);
    }, 1000);
  };

  return (
    <section
      id="emergency"
      ref={containerRef}
      className="py-24 md:py-32 bg-gradient-to-br from-[#0B0505] via-[#190C0D] to-[#040101] border-t border-red-500/10 text-white relative overflow-hidden"
    >
      {/* Ambient background glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[30rem] h-[30rem] rounded-full bg-red-600/5 filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] rounded-full bg-accent/5 filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="emergency-reveal text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-red-500/20 bg-red-500/5 backdrop-blur-md mb-6 w-fit mx-auto">
            <ShieldAlert className="w-3.5 h-3.5 text-red-500 animate-pulse" />
            <span className="text-[9px] tracking-luxuryWidest uppercase font-semibold text-red-400">
              Trauma Registry Command Center
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading text-white font-medium tracking-luxury mb-6 leading-tight">
            Urgent <span className="font-serif italic text-red-500">Emergency Care</span>
          </h2>
          <div className="w-12 h-[1px] bg-red-500/40 mx-auto mb-6" />
          <p className="font-body text-xs md:text-sm text-white/60 leading-relaxed max-w-xl mx-auto">
            Dedicated private critical care systems. Elysian dispatchers coordinate JCI mobile trauma units, helicopter medical teams, and immediate satellite audio links.
          </p>
        </div>

        {/* Command Modules Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          
          {/* Card 1: Immediate Satellite Hotline */}
          <div className="emergency-reveal flex flex-col justify-between rounded-3xl bg-white/[0.02] border border-red-500/15 p-8 relative overflow-hidden group shadow-lg shadow-red-950/10">
            <div className="absolute inset-0 bg-red-500/[0.01] group-hover:bg-red-500/[0.03] transition-colors duration-500 pointer-events-none" />
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-[9px] tracking-luxury uppercase font-bold text-red-400">
                  Direct Line
                </span>
                <Radio className="w-4 h-4 text-red-500 animate-pulse" />
              </div>

              <div>
                <h3 className="font-heading text-xl font-semibold tracking-luxury text-white mb-2">
                  Confidential Hotlink
                </h3>
                <p className="font-body text-xs text-white/55 leading-relaxed">
                  Call now for immediate priority triage. Average physician audio response target is under 45 seconds.
                </p>
              </div>

              {/* Pulsing Trigger Link */}
              <div className="relative py-8 flex items-center justify-center">
                <div className="pulse-ring absolute w-20 h-20 rounded-full border border-red-500/40 bg-red-500/5" />
                <div className="pulse-ring absolute w-20 h-20 rounded-full border border-red-500/20 bg-red-500/5" style={{ animationDelay: '0.7s' }} />
                
                <a 
                  href="tel:+1800ELYSIAN"
                  className="relative z-10 w-24 h-24 rounded-full bg-red-600 hover:bg-red-500 flex items-center justify-center shadow-lg shadow-red-600/35 group-hover:shadow-red-500/50 group-hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  <Phone className="w-8 h-8 text-white animate-bounce" style={{ animationDuration: '3s' }} />
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 text-center">
              <span className="block font-mono text-xl md:text-2xl font-bold tracking-luxury text-red-400">
                +1 800 ELYSIAN-911
              </span>
              <span className="text-[9px] uppercase tracking-wider text-white/30 block mt-1">
                24/7 Global Satellite Dispatch Active
              </span>
            </div>
          </div>

          {/* Card 2: ICU Ambulance Dispatcher */}
          <div className="emergency-reveal flex flex-col justify-between rounded-3xl bg-white/[0.02] border border-white/10 p-8 relative overflow-hidden group shadow-lg">
            <div className="absolute inset-0 bg-white/[0.01] group-hover:bg-white/[0.02] transition-colors duration-500 pointer-events-none" />

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-[9px] tracking-luxury uppercase font-bold text-accent">
                  Command Dispatch
                </span>
                <Truck className="w-4 h-4 text-accent" />
              </div>

              <div>
                <h3 className="font-heading text-xl font-semibold tracking-luxury text-white mb-2">
                  Mobile ICU Dispatch
                </h3>
                <p className="font-body text-xs text-white/50 leading-relaxed">
                  Enter your address or port coordinates. A state-of-the-art telemetry ambulance will be immediately dispatched.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {ambulanceLoading ? (
                  /* Glowing Skeleton loading state */
                  <div className="py-6 space-y-4 animate-pulse">
                    <div className="h-3.5 bg-white/10 rounded-md w-1/3" />
                    <div className="h-2.5 bg-white/5 rounded-md w-full" />
                    <div className="h-2.5 bg-white/5 rounded-md w-4/5" />
                    <div className="h-9 bg-white/5 rounded-xl w-full" />
                    <span className="block text-[8px] uppercase tracking-luxury text-accent font-bold pt-2 text-center animate-pulse">
                      Establishing ICU Dispatch Vector...
                    </span>
                  </div>
                ) : !ambulanceDispatched ? (
                  <form onSubmit={handleAmbulanceSubmit} className="space-y-4">
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-3.5 w-4 h-4 text-white/30" />
                      <input 
                        type="text" 
                        required
                        placeholder="Suite number, hotel, or coordinates"
                        value={ambulanceForm.location}
                        onChange={(e) => setAmbulanceForm(prev => ({ ...prev, location: e.target.value }))}
                        className="w-full pl-10 pr-4 py-3 bg-[#110909]/40 border border-white/10 rounded-xl font-body text-xs text-white placeholder-white/20 focus:outline-none focus:border-red-500 transition-colors"
                      />
                    </div>

                    <div className="relative">
                      <select 
                        value={ambulanceForm.severity}
                        onChange={(e) => setAmbulanceForm(prev => ({ ...prev, severity: e.target.value }))}
                        className="w-full px-4 py-3 bg-[#0d0707] border border-white/10 rounded-xl font-body text-xs text-white appearance-none cursor-pointer focus:outline-none focus:border-red-500"
                      >
                        <option value="cardiac">Cardiac Triage Alert</option>
                        <option value="neuro">Stroke / Neurological Trauma</option>
                        <option value="injury">Physical Trauma Response</option>
                        <option value="general">Unspecified Emergency</option>
                      </select>
                      <div className="absolute right-4 top-4.5 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[5px] border-t-white/40 pointer-events-none" />
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs tracking-luxury uppercase transition-all duration-300 shadow-md shadow-red-950/20 hover:shadow-red-600/20 cursor-pointer"
                    >
                      Command ICU Dispatch
                    </button>
                  </form>
                ) : (
                  <div className="py-4 space-y-4 text-center">
                    <div className="relative flex items-center justify-center py-4">
                      <div className="w-12 h-12 rounded-full border border-red-500 bg-red-500/10 flex items-center justify-center text-red-500 animate-pulse">
                        <Activity className="w-6 h-6 animate-pulse" />
                      </div>
                    </div>
                    <div>
                      <span className="block text-[8px] uppercase tracking-wider text-red-400 font-bold">
                        Registry Ref: {dispatchRef}
                      </span>
                      <span className="text-sm font-heading font-semibold text-white">
                        Mobile ICU En Route
                      </span>
                      <span className="block text-[10px] text-white/50 mt-1">
                        Satellite Telemetry GPS Active. <br />
                        Estimated Arrival: <strong className="text-accent">{dispatchEta} mins</strong>
                      </span>
                    </div>
                    
                    <button 
                      onClick={() => setAmbulanceDispatched(false)}
                      className="text-[9px] uppercase tracking-wider text-white/35 hover:text-white underline cursor-pointer"
                    >
                      Update Coordinates
                    </button>
                  </div>
                )}
              </AnimatePresence>
            </div>

            <div className="pt-6 border-t border-white/5">
              <span className="text-[8px] uppercase tracking-luxury font-bold text-white/30 flex items-center gap-1.5 justify-center">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                Private helipad coordinates available on request.
              </span>
            </div>
          </div>

          {/* Card 3: 60-Second Trauma Callback */}
          <div className="emergency-reveal flex flex-col justify-between rounded-3xl bg-white/[0.02] border border-white/10 p-8 relative overflow-hidden group shadow-lg">
            <div className="absolute inset-0 bg-white/[0.01] group-hover:bg-white/[0.02] transition-colors duration-500 pointer-events-none" />

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-[9px] tracking-luxury uppercase font-bold text-red-400">
                  Instant Callback
                </span>
                <Clock className="w-4 h-4 text-red-400" />
              </div>

              <div>
                <h3 className="font-heading text-xl font-semibold tracking-luxury text-white mb-2">
                  60-Sec Voice Link
                </h3>
                <p className="font-body text-xs text-white/50 leading-relaxed">
                  Submit your secure registry number below. Our satellite trauma department will establish a voice connection within 60 seconds.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {callbackLoading ? (
                  /* Glowing Skeleton loading state */
                  <div className="py-6 space-y-4 animate-pulse">
                    <div className="h-3.5 bg-white/10 rounded-md w-1/3" />
                    <div className="h-2.5 bg-white/5 rounded-md w-full" />
                    <div className="h-2.5 bg-white/5 rounded-md w-4/5" />
                    <div className="h-9 bg-white/5 rounded-xl w-full" />
                    <span className="block text-[8px] uppercase tracking-luxury text-red-400 font-bold pt-2 text-center animate-pulse">
                      Routing Satellite Audio Uplink...
                    </span>
                  </div>
                ) : !callbackRequested ? (
                  <form onSubmit={handleCallbackSubmit} className="space-y-4">
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-white/30" />
                      <input 
                        type="tel" 
                        required
                        placeholder="Secure phone number"
                        value={callbackPhone}
                        onChange={(e) => setCallbackPhone(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-[#110909]/40 border border-white/10 rounded-xl font-body text-xs text-white placeholder-white/20 focus:outline-none focus:border-red-500 transition-colors"
                      />
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-white text-secondary hover:bg-slate-100 font-bold text-xs tracking-luxury uppercase transition-all duration-300 shadow-md cursor-pointer"
                    >
                      Request Connection
                    </button>
                  </form>
                ) : (
                  <div className="py-4 space-y-4 text-center">
                    {secondsLeft > 0 ? (
                      <>
                        <div className="text-3xl font-heading font-black text-accent tracking-widest animate-pulse">
                          {secondsLeft}s
                        </div>
                        <div>
                          <span className="text-xs font-semibold text-white">
                            Establishing Satellite Link
                          </span>
                          <span className="block text-[9px] text-white/50 mt-1">
                            Trauma department dialing priority line: <br />
                            <strong className="text-white/80">{callbackPhone}</strong>
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-xl font-heading font-semibold text-green-400 tracking-wide">
                          Connected
                        </div>
                        <p className="font-body text-xs text-white/60 leading-relaxed">
                          Satellite registry link successfully active. Attending physician has established voice contact.
                        </p>
                      </>
                    )}

                    <button 
                      onClick={() => {
                        setCallbackRequested(false);
                        setTimerActive(false);
                      }}
                      className="text-[9px] uppercase tracking-wider text-white/35 hover:text-white underline cursor-pointer"
                    >
                      Request New Link
                    </button>
                  </div>
                )}
              </AnimatePresence>
            </div>

            <div className="pt-6 border-t border-white/5">
              <span className="text-[8px] uppercase tracking-luxury font-bold text-white/30 flex items-center gap-1.5 justify-center">
                <ShieldAlert className="w-3.5 h-3.5 text-red-500" />
                Encrypted end-to-end satellite audio link.
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
export default Emergency;
