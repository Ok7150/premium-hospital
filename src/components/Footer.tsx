import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered reveals for footer elements
      gsap.fromTo('.footer-reveal',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  const departments = [
    { name: "Robotic Neurosurgery", href: "#institutes" },
    { name: "Cardiovascular Sciences", href: "#institutes" },
    { name: "Precision Oncology", href: "#institutes" },
    { name: "Longevity & Cellular Medicine", href: "#institutes" }
  ];

  const quickLinks = [
    { name: "Philosophy Ethos", href: "#pillars" },
    { name: "Sanctum Suites", href: "#sanctum" },
    { name: "Eminent Faculty", href: "#faculty" },
    { name: "VIP Patient Journey", href: "#journey" },
    { name: "Emergency Dispatch", href: "#emergency" }
  ];

  const socialLinks = [
    { 
      name: "Facebook", 
      href: "https://facebook.com", 
      icon: () => (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
        </svg>
      )
    },
    { 
      name: "Twitter", 
      href: "https://twitter.com", 
      icon: () => (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      )
    },
    { 
      name: "Instagram", 
      href: "https://instagram.com", 
      icon: () => (
        <svg className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
        </svg>
      )
    },
    { 
      name: "LinkedIn", 
      href: "https://linkedin.com", 
      icon: () => (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      )
    }
  ];

  return (
    <footer 
      ref={containerRef}
      className="relative bg-[#060B14] text-white pt-24 pb-12 border-t border-white/5 overflow-hidden"
    >
      {/* Subtle background glow */}
      <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] rounded-full bg-accent/5 filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Column (Col 1 & 2) */}
          <div className="footer-reveal lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-accent/40 bg-accent/5">
                <Shield className="w-5 h-5 text-accent" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-xl font-semibold tracking-luxury uppercase text-white">
                  Elysian Health
                </span>
                <span className="text-[9px] tracking-luxuryWidest text-accent/80 -mt-1 uppercase">
                  Premier Medical & Sanctuary
                </span>
              </div>
            </div>

            <p className="font-body text-xs text-white/55 leading-relaxed max-w-sm">
              Elysian Premier Health Group represents the pinnacle of private clinical care, combining Harvard and Hopkins-trained department specialists with premium restorative hospitality.
            </p>

            {/* Accreditations Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="px-3 py-1.5 rounded bg-white/5 border border-white/10 text-[9px] uppercase font-bold tracking-luxury text-accent flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" /> JCI Accredited
              </span>
              <span className="px-3 py-1.5 rounded bg-white/5 border border-white/10 text-[9px] uppercase font-bold tracking-luxury text-white/70">
                HIPAA Compliant
              </span>
              <span className="px-3 py-1.5 rounded bg-white/5 border border-white/10 text-[9px] uppercase font-bold tracking-luxury text-white/70">
                ISO 9001
              </span>
            </div>

            {/* Social Directory */}
            <div className="space-y-2 pt-2">
              <span className="block text-[8px] uppercase tracking-luxury font-bold text-white/40">
                Sovereign Directory
              </span>
              <div className="flex items-center gap-3">
                {socialLinks.map((social, idx) => {
                  const IconComponent = social.icon;
                  return (
                    <a 
                      key={idx}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-accent hover:text-accent text-white/70 flex items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/5 cursor-pointer"
                      aria-label={`Visit Elysian Health on ${social.name}`}
                    >
                      <IconComponent />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Departments Column (Col 3) */}
          <div className="footer-reveal space-y-5">
            <h4 className="font-heading text-sm font-semibold tracking-luxury text-accent uppercase pb-2 border-b border-white/5">
              Clinics & Institutes
            </h4>
            <ul className="space-y-3">
              {departments.map((dept, idx) => (
                <li key={idx}>
                  <a 
                    href={dept.href}
                    className="relative font-body text-xs text-white/60 hover:text-accent transition-colors duration-300 py-1 flex items-center w-fit group"
                  >
                    {dept.name}
                    {/* Animated gold underline */}
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column (Col 4) */}
          <div className="footer-reveal space-y-5">
            <h4 className="font-heading text-sm font-semibold tracking-luxury text-accent uppercase pb-2 border-b border-white/5">
              Executive Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a 
                    href={link.href}
                    className="relative font-body text-xs text-white/60 hover:text-accent transition-colors duration-300 py-1 flex items-center w-fit group"
                  >
                    {link.name}
                    {/* Animated gold underline */}
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column (Col 5) */}
          <div className="footer-reveal space-y-5">
            <h4 className="font-heading text-sm font-semibold tracking-luxury text-accent uppercase pb-2 border-b border-white/5">
              The Elysian Gazette
            </h4>
            <p className="font-body text-xs text-white/50 leading-relaxed">
              Subscribe to receive private clinical updates, longevity research briefings, and administrative bulletins.
            </p>

            <AnimatePresence mode="wait">
              {!subscribed ? (
                <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                  <div className="flex items-center bg-white/[0.03] border border-white/10 rounded-xl overflow-hidden focus-within:border-accent focus-within:bg-white/[0.06] transition-all duration-300">
                    <input 
                      type="email" 
                      required
                      placeholder="Enter secure email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-transparent border-0 flex-grow px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none"
                    />
                    <button 
                      type="submit"
                      className="p-3 text-white/50 hover:text-accent transition-colors cursor-pointer"
                      aria-label="Subscribe to Gazette"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-[8px] text-white/30 tracking-wider">
                    🔐 Encrypted dispatch. Unsubscribe at any time.
                  </span>
                </form>
              ) : (
                <div className="flex items-center gap-2 p-3.5 rounded-xl border border-accent/20 bg-accent/5 text-accent text-xs font-semibold animate-pulse">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Gazette registry active. Welcome.</span>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Contacts & Address info */}
        <div className="footer-reveal grid grid-cols-1 md:grid-cols-3 gap-8 py-10 text-xs border-b border-white/5 text-white/60">
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-accent" />
            </div>
            <div>
              <span className="font-body text-[9px] uppercase tracking-luxury text-slate-400 block mb-0.5">
                Clinical Sanctuary Facility
              </span>
              <span className="font-body text-xs text-white/85">
                740 Sanctuary Heights, Aspen, CO 81611
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4 text-accent" />
            </div>
            <div>
              <span className="font-body text-[9px] uppercase tracking-luxury text-slate-400 block mb-0.5">
                Sovereign Registry Desk
              </span>
              <a href="tel:+18003597426" className="font-body text-xs text-white/85 hover:text-accent transition-colors">
                +1 (800) 359-7426
              </a>
              <span className="text-white/40 font-mono text-[10px] mx-1.5">&bull;</span>
              <a href="tel:+13035550190" className="font-body text-xs text-white/85 hover:text-accent transition-colors">
                +1 (303) 555-0190
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4 text-accent" />
            </div>
            <div>
              <span className="font-body text-[9px] uppercase tracking-luxury text-slate-400 block mb-0.5">
                Secure Registry Email
              </span>
              <a href="mailto:registry@elysianhealth.com" className="font-body text-xs text-white/85 hover:text-accent transition-colors">
                registry@elysianhealth.com
              </a>
            </div>
          </div>

        </div>

        {/* Subfooter */}
        <div className="footer-reveal flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 text-[10px] text-white/40 font-body">
          
          <div className="space-y-1">
            <span>&copy; {new Date().getFullYear()} Elysian Premier Health Group. All sovereign rights reserved.</span>
            <p className="max-w-2xl leading-normal text-white/30 text-[9px]">
              Elysian Health is a private clinical establishment. Clinical treatments are subject to board diagnostics clearance. Emergency transport is provided by contracted flight operators.
            </p>
          </div>

          <div className="flex items-center gap-6 shrink-0">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Patient Bill of Rights</a>
            <a href="#" className="hover:text-accent transition-colors">HIPAA Disclosures</a>
          </div>

        </div>

      </div>
    </footer>
  );
};
export default Footer;
