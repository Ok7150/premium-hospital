import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Shield, PhoneCall } from 'lucide-react';

interface NavbarProps {
  onContactClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Basic spy scroll
      const sections = ['home', 'pillars', 'institutes', 'sanctum', 'faculty', 'journey', 'emergency', 'booking'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Philosophy', href: '#pillars', id: 'pillars' },
    { name: 'Institutes', href: '#institutes', id: 'institutes' },
    { name: 'Sanctum Suites', href: '#sanctum', id: 'sanctum' },
    { name: 'Faculty', href: '#faculty', id: 'faculty' },
    { name: 'VIP Journey', href: '#journey', id: 'journey' },
  ];

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-secondary/80 backdrop-blur-premium border-b border-white/5 py-4 shadow-premium' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-accent/30 group-hover:border-accent transition-colors duration-500">
              <Shield className="w-5 h-5 text-accent group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 rounded-full border border-accent/10 scale-125 group-hover:scale-150 opacity-0 group-hover:opacity-100 transition-all duration-500" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-xl font-semibold tracking-luxury text-white group-hover:text-accent transition-colors duration-300">
                ELYSIAN
              </span>
              <span className="text-[9px] tracking-luxuryWidest text-accent/80 -mt-1 uppercase">
                Premier Health
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`relative text-xs tracking-luxuryWide uppercase font-medium transition-colors duration-300 hover:text-accent py-2 ${
                  activeSection === link.id ? 'text-accent' : 'text-white/80'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 w-full h-[1px] bg-accent"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-6">
            <button
              onClick={() => {
                const target = document.querySelector('#emergency');
                if (target) {
                  target.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="flex items-center gap-2 text-white/70 hover:text-white text-xs tracking-luxury font-medium transition-colors duration-300 cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5 text-accent animate-pulse" />
              <span>Emergency Services</span>
            </button>
            
            <button
              onClick={onContactClick}
              className="relative overflow-hidden group px-6 py-2.5 rounded-full bg-accent hover:bg-accent-light text-secondary text-xs font-semibold tracking-luxury uppercase transition-all duration-500 shadow-md hover:shadow-premiumHover"
            >
              <span className="relative z-10">Private Inquiry</span>
              <div className="absolute inset-0 bg-white/20 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-white hover:text-accent transition-colors"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[70px] z-40 lg:hidden bg-secondary/95 backdrop-blur-premium border-t border-white/5 flex flex-col justify-between p-8"
          >
            <div className="flex flex-col gap-6 mt-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`text-lg font-heading tracking-luxury uppercase ${
                    activeSection === link.id ? 'text-accent' : 'text-white'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-4 mb-8">
              <button 
                onClick={() => {
                  setIsOpen(false);
                  const target = document.querySelector('#emergency');
                  if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="flex items-center gap-3 text-white/70 text-sm font-medium py-3 border-b border-white/10 w-full text-left cursor-pointer"
              >
                <PhoneCall className="w-4 h-4 text-accent animate-pulse" />
                <span>Emergency Services</span>
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onContactClick();
                }}
                className="w-full py-4 rounded-full bg-accent text-secondary font-semibold tracking-luxury uppercase text-center text-xs shadow-md"
              >
                Private Inquiry
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
export default Navbar;
