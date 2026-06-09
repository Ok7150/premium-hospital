import React, { useState, useEffect, useRef } from 'react';

export const CursorFollower: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const ringX = useRef(0);
  const ringY = useRef(0);

  useEffect(() => {
    // Hide custom cursor follower on touch viewports (mobile/tablet layouts)
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;
      
      // Update dot position instantly
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const handleMouseLeaveWindow = () => {
      if (ringRef.current && dotRef.current) {
        ringRef.current.style.opacity = '0';
        dotRef.current.style.opacity = '0';
      }
    };

    const handleMouseEnterWindow = () => {
      if (ringRef.current && dotRef.current) {
        ringRef.current.style.opacity = '1';
        dotRef.current.style.opacity = '1';
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);

    // Inertial follow animation loop (lerp)
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Lerp follow math
      const ease = 0.12;
      ringX.current += (mouseX.current - ringX.current) * ease;
      ringY.current += (mouseY.current - ringY.current) * ease;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.current}px, ${ringY.current}px, 0)`;
      }
    };

    animate();

    // Hover listeners
    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => setIsHovered(false);

    const attachHoverListeners = () => {
      const selectors = 'a, button, select, input, option, textarea, [role="button"], .interactive-cursor';
      const items = document.querySelectorAll(selectors);
      items.forEach(item => {
        item.addEventListener('mouseenter', handleMouseEnter);
        item.addEventListener('mouseleave', handleMouseLeave);
      });
    };

    attachHoverListeners();

    // Watch for DOM changes to attach listeners to dynamic elements
    const mutationObserver = new MutationObserver(attachHoverListeners);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
      cancelAnimationFrame(animationId);
      mutationObserver.disconnect();
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Trailing Outer Ring */}
      <div 
        ref={ringRef}
        className={`fixed top-0 left-0 w-8 h-8 -mt-4 -ml-4 rounded-full border pointer-events-none z-[9999] transition-all duration-300 ease-out opacity-0 ${
          isHovered 
            ? 'scale-150 border-accent bg-accent/5 shadow-[0_0_15px_rgba(212,175,55,0.25)]' 
            : 'border-accent/40 bg-transparent'
        }`}
      />
      {/* Inner Dot */}
      <div 
        ref={dotRef}
        className={`fixed top-0 left-0 w-1.5 h-1.5 -mt-0.75 -ml-0.75 rounded-full bg-accent pointer-events-none z-[9999] transition-opacity duration-300 opacity-0 ${
          isHovered ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </>
  );
};
export default CursorFollower;
