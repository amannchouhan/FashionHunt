"use client";
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import Link from 'next/link';

const Hero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current, 
      alpha: true, 
      antialias: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Particle System - Refined for subtle depth
    const particlesCount = 3000;
    const posArray = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 15;
    }
    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.003, // Smaller for sophistication
      color: '#FFFFFF',
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending
    });
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    camera.position.z = 5;

    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) - 0.5;
      mouseY = (event.clientY / window.innerHeight) - 0.5;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      requestAnimationFrame(animate);
      particlesMesh.rotation.y += 0.0005;
      gsap.to(particlesMesh.rotation, {
        y: mouseX * 0.3,
        x: -mouseY * 0.3,
        duration: 3,
        ease: 'power1.out'
      });
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    gsap.from('.hero-reveal', {
      y: 40,
      opacity: 0,
      duration: 2,
      stagger: 0.3,
      ease: 'expo.out',
      delay: 0.5
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-matte-black">
      {/* High-End Background Image */}
      <img 
        src="/midnight_luxury_hero_bg_1776849104924.png" 
        alt="Background" 
        className="absolute inset-0 w-full h-full object-cover object-top opacity-60 grayscale"
      />
      
      {/* Gradient Overlays for depth and readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-matte-black/40 to-matte-black" />
      <div className="absolute inset-0 bg-gradient-to-r from-matte-black/60 via-transparent to-matte-black/60" />

      {/* Particle Overlay */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none mix-blend-screen opacity-20" />
      
      <div className="hero-content relative z-10 text-center px-6">
        <h2 className="hero-reveal font-caps text-[10px] tracking-[0.8em] text-white/40 mb-10 uppercase">
          Digital Archive v.01
        </h2>
        
        <h1 className="hero-reveal font-display text-5xl md:text-7xl font-light text-white tracking-fashion leading-tight mb-12 mix-blend-difference">
          WEAR YOUR <br /> 
          <span className="italic text-glow-gold">IDENTITY</span>
        </h1>

        <p className="hero-reveal max-w-lg mx-auto font-body text-zinc-400 text-xs md:text-sm leading-relaxed mb-16 tracking-[0.2em] opacity-60">
          NOT MASS PRODUCED. NOT AUTOMATED. <br />
          DESIGNED BY YOU, CRAFTED FOR THE AVANT-GARDE.
        </p>
        
        <div className="hero-reveal flex flex-col md:flex-row items-center justify-center gap-10">
          <Link href="/studio" className="group relative px-14 py-5 bg-white text-black font-caps text-[9px] tracking-[0.4em] overflow-hidden transition-all duration-700 hover:bg-neon-purple hover:text-white">
            <span className="relative z-10">INITIALIZE STUDIO</span>
          </Link>
          
          <Link href="/subscriptions" className="group flex items-center gap-4 py-5 font-caps text-[9px] tracking-[0.4em] text-zinc-500 hover:text-white transition-all duration-700">
            EXPLORE ACCESS
          </Link>
        </div>
      </div>

      {/* Aesthetic Accents */}
      <div className="absolute bottom-16 left-16 flex flex-col gap-6 opacity-20">
        <div className="w-[1px] h-20 bg-white" />
        <span className="font-display italic text-[10px] tracking-[0.4em] text-white uppercase origin-left rotate-90 translate-y-12">
          Archival Data
        </span>
      </div>
    </section>
  );
};

export default Hero;
