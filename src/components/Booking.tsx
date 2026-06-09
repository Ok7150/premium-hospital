import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, User, Phone, CheckCircle2, ShieldCheck, Clock, Activity, Sparkles } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

interface DoctorInfo {
  id: string;
  name: string;
  specialty: string;
}

interface DepartmentInfo {
  id: string;
  name: string;
  doctors: DoctorInfo[];
}

const DEPARTMENTS: DepartmentInfo[] = [
  {
    id: "cardio",
    name: "Cardiovascular Sciences",
    doctors: [
      { id: "mercer", name: "Dr. Alan Mercer", specialty: "Chief of Cardiology" },
      { id: "chen", name: "Dr. Olivia Chen", specialty: "Interventional Cardiologist" }
    ]
  },
  {
    id: "neuro",
    name: "Robotic Neurosurgery",
    doctors: [
      { id: "xavier", name: "Dr. Charles Xavier", specialty: "Senior Neurosurgeon" },
      { id: "jenkins", name: "Dr. Sarah Jenkins", specialty: "Microsurgery Specialist" }
    ]
  },
  {
    id: "oncology",
    name: "Precision Oncology",
    doctors: [
      { id: "vance", name: "Dr. Helena Vance", specialty: "Director of Oncology" },
      { id: "thorne", name: "Dr. Marcus Thorne", specialty: "Immunotherapy Pioneer" }
    ]
  },
  {
    id: "longevity",
    name: "Longevity & Cellular Medicine",
    doctors: [
      { id: "ross", name: "Dr. Anthony Ross", specialty: "Cellular Regenerist" },
      { id: "wu", name: "Dr. Evelyn Wu", specialty: "Senescence Biologist" }
    ]
  }
];

const TIME_SLOTS = [
  "09:00 AM",
  "10:30 AM",
  "11:00 AM",
  "01:00 PM",
  "02:30 PM",
  "04:00 PM"
];

export const Booking: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    department: 'cardio',
    doctor: 'mercer',
    date: '',
    time: '09:00 AM'
  });

  const [refId, setRefId] = useState('');

  const containerRef = useRef<HTMLDivElement | null>(null);
  const successRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo('.booking-header',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          scrollTrigger: {
            trigger: '.booking-header',
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Form wrapper reveal
      gsap.fromTo('.booking-form-wrapper',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.booking-form-wrapper',
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // GSAP animation for success screen
  useEffect(() => {
    if (submitted && successRef.current) {
      const ctx = gsap.context(() => {
        // Bounce in the check circle
        gsap.fromTo('.success-icon',
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' }
        );
        // Reveal text lines staggers
        gsap.fromTo('.success-reveal',
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power2.out', delay: 0.3 }
        );
      }, successRef);
      return () => ctx.revert();
    }
  }, [submitted]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDepartmentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const deptId = e.target.value;
    const dept = DEPARTMENTS.find(d => d.id === deptId);
    const firstDocId = dept ? dept.doctors[0].id : '';
    setFormData(prev => ({
      ...prev,
      department: deptId,
      doctor: firstDocId
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) {
      alert("Please fill in all mandatory fields.");
      return;
    }

    setLoading(true);
    // Simulate premium encrypted registry API submission
    setTimeout(() => {
      setRefId(`ELS-${Math.floor(Math.random() * 90000) + 10000}`);
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const selectedDept = DEPARTMENTS.find(d => d.id === formData.department);
  const selectedDoc = selectedDept?.doctors.find(d => d.id === formData.doctor);

  return (
    <section 
      id="booking"
      ref={containerRef}
      className="py-24 md:py-32 bg-[#080E1C] relative overflow-hidden text-white"
    >
      {/* Decorative luxury gradient blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[38rem] h-[38rem] rounded-full bg-accent/5 filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-15%] left-[-15%] w-[42rem] h-[42rem] rounded-full bg-primary/20 filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="booking-header text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] tracking-luxuryWidest uppercase font-semibold text-accent mb-4 block">
            Private Concierge Registry
          </span>
          <h2 className="text-3xl md:text-5xl font-heading text-white font-medium tracking-luxury mb-6 leading-tight">
            Schedule a <span className="font-serif italic text-accent">Clinical Consultation</span>
          </h2>
          <div className="w-12 h-[1px] bg-accent/65 mx-auto mb-6" />
          <p className="font-body text-xs md:text-sm text-white/60 leading-relaxed max-w-xl mx-auto">
            Initiate a secure clinical appointment check-in. Our medical registrars will coordinate telemetry logs and schedule your private specialist slot.
          </p>
        </div>

        {/* Floating Glass Form Container */}
        <div className="booking-form-wrapper max-w-5xl mx-auto rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.5)] overflow-hidden p-8 md:p-12 relative">
          
          <AnimatePresence mode="wait">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* 2-Column Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
                  {loading && (
                    <div className="absolute inset-0 bg-[#080E1C]/85 backdrop-blur-sm z-30 flex flex-col justify-center items-center space-y-6 rounded-3xl">
                      <div className="w-10 h-10 rounded-full border-2 border-accent border-t-transparent animate-spin" />
                      <div className="space-y-3 w-3/4 max-w-sm">
                        <div className="h-3.5 bg-white/10 rounded-md w-1/3 animate-pulse" />
                        <div className="h-2 bg-white/5 rounded-md w-full animate-pulse" />
                        <div className="h-2 bg-white/5 rounded-md w-4/5 animate-pulse" />
                        <div className="h-2 bg-white/5 rounded-md w-2/3 animate-pulse" />
                      </div>
                      <span className="text-[9px] uppercase tracking-luxury font-bold text-accent-light animate-pulse">
                        Encrypting Telemetry & Logging Registry...
                      </span>
                    </div>
                  )}
                  
                  {/* Left Form Column (2/3 width) */}
                  <div className="lg:col-span-2 space-y-6">
                    
                    {/* Row 1: Name and Phone */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Name input */}
                      <div className="flex flex-col relative group">
                        <label htmlFor="name" className="font-body text-[10px] uppercase tracking-luxury font-semibold text-white/70 mb-2">
                          Full Name
                        </label>
                        <div className="relative">
                          <User className="absolute left-4 top-3.5 w-4 h-4 text-white/30 group-focus-within:text-accent transition-colors" />
                          <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                            onFocus={() => setFocusedField('name')}
                            onBlur={() => setFocusedField(null)}
                            className="w-full pl-11 pr-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl font-body text-xs text-white placeholder-white/20 focus:bg-white/[0.06] transition-all duration-300 focus:outline-none"
                          />
                          {/* Active gold focus line */}
                          <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white/5 pointer-events-none" />
                          <div 
                            className={`absolute bottom-0 left-1/2 h-[1.5px] bg-accent rounded-full pointer-events-none transition-all duration-500 ease-out origin-center -translate-x-1/2 ${
                              focusedField === 'name' ? 'w-full opacity-100' : 'w-0 opacity-0'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Phone input */}
                      <div className="flex flex-col relative group">
                        <label htmlFor="phone" className="font-body text-[10px] uppercase tracking-luxury font-semibold text-white/70 mb-2">
                          Confidential Phone
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-3.5 w-4 h-4 text-white/30 group-focus-within:text-accent transition-colors" />
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            required
                            placeholder="+1 (555) 000-0000"
                            value={formData.phone}
                            onChange={handleChange}
                            onFocus={() => setFocusedField('phone')}
                            onBlur={() => setFocusedField(null)}
                            className="w-full pl-11 pr-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl font-body text-xs text-white placeholder-white/20 focus:bg-white/[0.06] transition-all duration-300 focus:outline-none"
                          />
                          {/* Active gold focus line */}
                          <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white/5 pointer-events-none" />
                          <div 
                            className={`absolute bottom-0 left-1/2 h-[1.5px] bg-accent rounded-full pointer-events-none transition-all duration-500 ease-out origin-center -translate-x-1/2 ${
                              focusedField === 'phone' ? 'w-full opacity-100' : 'w-0 opacity-0'
                            }`}
                          />
                        </div>
                      </div>

                    </div>

                    {/* Row 2: Department and Doctor */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Department Select */}
                      <div className="flex flex-col relative group">
                        <label htmlFor="department" className="font-body text-[10px] uppercase tracking-luxury font-semibold text-white/70 mb-2">
                          Clinical Department
                        </label>
                        <div className="relative">
                          <select
                            id="department"
                            name="department"
                            value={formData.department}
                            onChange={handleDepartmentChange}
                            onFocus={() => setFocusedField('department')}
                            onBlur={() => setFocusedField(null)}
                            className="w-full px-4 py-3 bg-[#0c1324] border border-white/10 rounded-xl font-body text-xs text-white appearance-none cursor-pointer focus:bg-[#111b30] transition-all duration-300 focus:outline-none"
                          >
                            {DEPARTMENTS.map((dept) => (
                              <option key={dept.id} value={dept.id} className="bg-[#0b1220] text-white">
                                {dept.name}
                              </option>
                            ))}
                          </select>
                          <div className="absolute right-4 top-4.5 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[5px] border-t-white/40 pointer-events-none" />
                          {/* Active gold focus line */}
                          <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white/5 pointer-events-none" />
                          <div 
                            className={`absolute bottom-0 left-1/2 h-[1.5px] bg-accent rounded-full pointer-events-none transition-all duration-500 ease-out origin-center -translate-x-1/2 ${
                              focusedField === 'department' ? 'w-full opacity-100' : 'w-0 opacity-0'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Doctor Select */}
                      <div className="flex flex-col relative group">
                        <label htmlFor="doctor" className="font-body text-[10px] uppercase tracking-luxury font-semibold text-white/70 mb-2">
                          Attending Specialist
                        </label>
                        <div className="relative">
                          <select
                            id="doctor"
                            name="doctor"
                            value={formData.doctor}
                            onChange={handleChange}
                            onFocus={() => setFocusedField('doctor')}
                            onBlur={() => setFocusedField(null)}
                            className="w-full px-4 py-3 bg-[#0c1324] border border-white/10 rounded-xl font-body text-xs text-white appearance-none cursor-pointer focus:bg-[#111b30] transition-all duration-300 focus:outline-none"
                          >
                            {selectedDept?.doctors.map((doc) => (
                              <option key={doc.id} value={doc.id} className="bg-[#0b1220] text-white">
                                {doc.name} ({doc.specialty})
                              </option>
                            ))}
                          </select>
                          <div className="absolute right-4 top-4.5 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[5px] border-t-white/40 pointer-events-none" />
                          {/* Active gold focus line */}
                          <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white/5 pointer-events-none" />
                          <div 
                            className={`absolute bottom-0 left-1/2 h-[1.5px] bg-accent rounded-full pointer-events-none transition-all duration-500 ease-out origin-center -translate-x-1/2 ${
                              focusedField === 'doctor' ? 'w-full opacity-100' : 'w-0 opacity-0'
                            }`}
                          />
                        </div>
                      </div>

                    </div>

                    {/* Row 3: Date and Time */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Date Input */}
                      <div className="flex flex-col relative group">
                        <label htmlFor="date" className="font-body text-[10px] uppercase tracking-luxury font-semibold text-white/70 mb-2">
                          Preferred Date
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-3.5 w-4 h-4 text-white/30 group-focus-within:text-accent transition-colors pointer-events-none" />
                          <input
                            id="date"
                            name="date"
                            type="date"
                            required
                            value={formData.date}
                            onChange={handleChange}
                            onFocus={() => setFocusedField('date')}
                            onBlur={() => setFocusedField(null)}
                            className="w-full pl-11 pr-4 py-3 bg-[#0c1324] border border-white/10 rounded-xl font-body text-xs text-white placeholder-white/20 focus:bg-white/[0.06] transition-all duration-300 focus:outline-none [color-scheme:dark]"
                          />
                          {/* Active gold focus line */}
                          <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white/5 pointer-events-none" />
                          <div 
                            className={`absolute bottom-0 left-1/2 h-[1.5px] bg-accent rounded-full pointer-events-none transition-all duration-500 ease-out origin-center -translate-x-1/2 ${
                              focusedField === 'date' ? 'w-full opacity-100' : 'w-0 opacity-0'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Time Slots Selector */}
                      <div className="flex flex-col relative">
                        <label className="font-body text-[10px] uppercase tracking-luxury font-semibold text-white/70 mb-2 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-accent" /> Preferred Time Slot
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {TIME_SLOTS.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setFormData(prev => ({ ...prev, time: slot }))}
                              className={`py-2.5 px-2 rounded-xl font-body text-[10px] text-center border tracking-wide transition-all duration-300 cursor-pointer ${
                                formData.time === slot
                                  ? 'bg-accent border-accent text-secondary font-bold shadow-lg shadow-accent/15 scale-102'
                                  : 'bg-white/[0.02] border-white/5 hover:border-white/20 text-white/70 hover:text-white hover:bg-white/[0.04]'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>

                    </div>

                  </div>

                  {/* Right Summary Column (1/3 width) */}
                  <div className="lg:col-span-1">
                    <div className="bg-white/[0.02] border border-white/[0.08] rounded-2xl p-6 flex flex-col justify-between h-full space-y-6">
                      
                      <div className="space-y-6">
                        <div className="flex items-center gap-2 pb-4 border-b border-white/[0.08]">
                          <Activity className="w-4 h-4 text-accent animate-pulse" />
                          <span className="font-heading text-xs font-semibold tracking-luxury uppercase text-white">
                            Registry Summary
                          </span>
                        </div>
                        
                        <div className="space-y-4">
                          <div>
                            <span className="block text-[8px] uppercase tracking-wider text-white/40 mb-0.5">Patient Guest</span>
                            <span className="text-xs font-medium text-white">{formData.name || "Designated VIP Guest"}</span>
                          </div>
                          
                          <div>
                            <span className="block text-[8px] uppercase tracking-wider text-white/40 mb-0.5">Clinical Department</span>
                            <span className="text-xs font-medium text-white">
                              {selectedDept?.name || "Unassigned"}
                            </span>
                          </div>
                          
                          <div>
                            <span className="block text-[8px] uppercase tracking-wider text-white/40 mb-0.5">Attending Specialist</span>
                            <span className="text-xs font-medium text-accent">
                              {selectedDoc?.name || "Unassigned"}
                            </span>
                            <span className="block text-[9px] text-white/50">{selectedDoc?.specialty}</span>
                          </div>
                          
                          <div>
                            <span className="block text-[8px] uppercase tracking-wider text-white/40 mb-0.5">Schedule Target</span>
                            <span className="text-xs font-medium text-white flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-accent-light" />
                              {formData.date ? new Date(formData.date).toLocaleDateString(undefined, { dateStyle: 'medium' }) : "Date unselected"}
                              {formData.date && ` at ${formData.time}`}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3 pt-6 border-t border-white/[0.08] text-[9px] text-white/50 leading-relaxed">
                        <div className="flex items-center gap-1.5 text-accent">
                          <ShieldCheck className="w-4 h-4" />
                          <span className="uppercase tracking-wider font-bold">End-to-End HIPAA Secured</span>
                        </div>
                        <p>All transmitted data utilizes absolute 256-bit encryption pipelines matching the highest clinical security standards.</p>
                      </div>

                    </div>
                  </div>

                </div>

                {/* Submit Row */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-white/5">
                  <span className="text-[10px] text-white/50 leading-relaxed flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-accent animate-spin" style={{ animationDuration: '6s' }} />
                    Verify details before clinical submission.
                  </span>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto px-8 py-4 rounded-full bg-accent hover:bg-accent-light text-secondary font-bold text-xs tracking-luxury uppercase transition-all duration-500 shadow-lg hover:shadow-accent/15 hover:-translate-y-0.5 disabled:opacity-50 cursor-pointer"
                  >
                    {loading ? 'Transmitting Encryption...' : 'Transmit Secure Booking'}
                  </button>
                </div>

              </form>
            ) : (
              /* Success Panel */
              <div ref={successRef} className="text-center py-12 space-y-6 max-w-xl mx-auto">
                <div className="success-icon w-16 h-16 rounded-full bg-accent/15 border border-accent/20 flex items-center justify-center mx-auto text-accent shadow-lg shadow-accent/5">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                
                <h3 className="success-reveal font-heading text-2xl md:text-3xl font-semibold text-white tracking-luxury">
                  Booking Secured & Logged
                </h3>
                
                <p className="success-reveal font-body text-xs md:text-sm text-white/70 leading-relaxed">
                  Thank you, <strong className="text-accent">{formData.name}</strong>. Your clinical request has been safely logged under concierge reference <span className="font-mono text-accent-light font-bold">{refId}</span>.
                </p>
                
                <div className="success-reveal bg-white/[0.02] border border-white/5 rounded-2xl p-5 space-y-3 text-left">
                  <span className="block text-[8px] uppercase tracking-wider text-accent font-bold">Appointment Registry Details</span>
                  <div className="grid grid-cols-2 gap-4 text-xs font-body">
                    <div>
                      <span className="block text-[8px] text-white/40 uppercase">Specialist</span>
                      <span className="text-white font-medium">{selectedDoc?.name}</span>
                    </div>
                    <div>
                      <span className="block text-[8px] text-white/40 uppercase">Department</span>
                      <span className="text-white font-medium">{selectedDept?.name}</span>
                    </div>
                    <div>
                      <span className="block text-[8px] text-white/40 uppercase">Arrival Date</span>
                      <span className="text-white font-medium">{formData.date}</span>
                    </div>
                    <div>
                      <span className="block text-[8px] text-white/40 uppercase">Registry Time</span>
                      <span className="text-white font-medium">{formData.time}</span>
                    </div>
                  </div>
                </div>

                <p className="success-reveal font-body text-xs text-white/50 italic pt-2">
                  A concierge care coordinator will contact your registry line ({formData.phone}) within the hour.
                </p>
                
                <button
                  onClick={() => {
                    setFormData({
                      name: '',
                      phone: '',
                      department: 'cardio',
                      doctor: 'mercer',
                      date: '',
                      time: '09:00 AM'
                    });
                    setSubmitted(false);
                  }}
                  className="success-reveal px-6 py-3 rounded-full border border-white/10 hover:border-accent text-white/70 hover:text-secondary hover:bg-accent font-semibold text-xs tracking-luxury uppercase transition-all duration-300 cursor-pointer"
                >
                  Schedule Another Slot
                </button>
              </div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
};
export default Booking;
