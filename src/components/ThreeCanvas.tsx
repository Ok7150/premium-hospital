import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ThreeCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    // Scene setup
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 24;

    // WebGL Renderer with Alpha support for overlay layers
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // Geometry: DNA Double Helix Particles
    const particleCount = 160;
    const helixRadius = 4.5;
    const helixLength = 32;
    const pitch = 0.45; // tightness of helix twist
    
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    // We have two strands in our helix
    for (let i = 0; i < particleCount; i++) {
      const isStrandB = i % 2 === 0;
      const angle = (i / particleCount) * helixLength * pitch + (isStrandB ? Math.PI : 0);
      const y = (i / particleCount) * helixLength - (helixLength / 2); // stretch along vertical
      
      const x = Math.cos(angle) * helixRadius;
      const z = Math.sin(angle) * helixRadius;
      
      const idx = i * 3;
      positions[idx] = x;
      positions[idx + 1] = y;
      positions[idx + 2] = z;

      // Color: luxury gold (#D4AF37)
      const brightness = 0.6 + Math.random() * 0.4;
      colors[idx] = 0.83 * brightness;     // R
      colors[idx + 1] = 0.69 * brightness; // G
      colors[idx + 2] = 0.22 * brightness; // B
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Create a circular point texture using canvas
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
    }
    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.PointsMaterial({
      size: 0.6,
      map: texture,
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Animation variables
    let animationId: number;
    let targetX = 0;
    let targetY = 0;
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    // Mouse coordinates tracker for Parallax
    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX - windowHalfX) * 0.02;
      targetY = (e.clientY - windowHalfY) * 0.02;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Render loop
    const clock = new THREE.Clock();
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Rotate DNA double helix slowly
      points.rotation.y = elapsedTime * 0.15;
      
      // Wave particles using a sine function
      const positionsAttr = geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        const originalY = (i / particleCount) * helixLength - (helixLength / 2);
        // Waves along the helix length
        positionsAttr.setY(i, originalY + Math.sin(elapsedTime * 1.8 + originalY * 0.4) * 0.35);
      }
      positionsAttr.needsUpdate = true;

      // Mouse Parallax drift camera
      camera.position.x += (targetX - camera.position.x) * 0.05;
      camera.position.y += (-targetY - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup on unmount
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      material.dispose();
      geometry.dispose();
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden opacity-30 select-none"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};
export default ThreeCanvas;
