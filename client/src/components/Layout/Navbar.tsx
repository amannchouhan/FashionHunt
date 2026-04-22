"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef(null);
  const linksRef = useRef<HTMLDivElement>(null);

  // Scroll detection for fade effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mobile Menu Animation
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      gsap.to(menuRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power4.out",
        display: 'flex'
      });
      if (linksRef.current) {
        gsap.fromTo(linksRef.current.children, 
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power4.out", delay: 0.3 }
        );
      }
    } else {
      document.body.style.overflow = 'auto';
      gsap.to(menuRef.current, {
        y: '-100%',
        opacity: 0,
        duration: 0.6,
        ease: "power4.in",
        onComplete: () => {
          if (menuRef.current) (menuRef.current as any).style.display = 'none';
        }
      });
    }
  }, [isOpen]);

  const navLinks = [
    { name: 'Customize', path: '/studio' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
    { name: 'Subscription', path: '/subscriptions' },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-[60] transition-all duration-1000 ease-in-out px-10 py-10 lg:px-20 lg:py-12 ${isScrolled ? 'bg-black/70 backdrop-blur-xl py-6 lg:py-8' : 'bg-transparent'}`}
      >
        <div className="flex items-center justify-between max-w-[1800px] mx-auto">
          {/* Logo - Left */}
          <Link href="/" className="font-display text-lg lg:text-xl text-white font-light tracking-[0.8em] uppercase transition-opacity duration-500 hover:opacity-50">
            LUXE_CORE
          </Link>

          {/* Desktop Links - Right */}
          <div className="hidden md:flex items-center gap-16">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.path}
                className="font-caps text-[10px] tracking-[0.4em] text-white/70 hover:text-white transition-all duration-500 uppercase relative group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-white transition-all duration-500 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Mobile Trigger */}
          <button 
            onClick={() => setIsOpen(true)}
            className="md:hidden text-white transition-opacity hover:opacity-50"
          >
            <span className="material-symbols-outlined font-light">menu</span>
          </button>
        </div>
      </nav>

      {/* Mobile Fullscreen Menu */}
      <div 
        ref={menuRef}
        className="fixed inset-0 z-[70] bg-black flex flex-col items-center justify-center hidden opacity-0"
        style={{ transform: 'translateY(-100%)' }}
      >
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-12 right-12 text-white hover:opacity-50 transition-opacity"
        >
          <span className="material-symbols-outlined text-3xl font-light">close</span>
        </button>

        <div ref={linksRef} className="flex flex-col items-center gap-16">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.path}
              onClick={() => setIsOpen(false)}
              className="font-display text-4xl lg:text-6xl text-white/40 hover:text-white transition-all duration-700 tracking-[0.2em] transform hover:scale-105 uppercase"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;
