"use client";
import React, { useState } from 'react';
import Navbar from '@/components/Layout/Navbar';
import Footer from '@/components/Layout/Footer';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  return (
    <div className="min-h-screen bg-matte-black flex flex-col">
      <Navbar />
      
      <main className="flex-1 py-32 px-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-32">
          {/* Left: Info */}
          <div className="flex-1 lg:sticky lg:top-32 self-start animate-in fade-in slide-in-from-left-8 duration-1000">
            <h2 className="font-caps text-[9px] tracking-[0.8em] text-zinc-700 mb-8 uppercase">Neural Interface</h2>
            <h1 className="font-display text-4xl md:text-5xl text-white font-light tracking-[0.1em] leading-tight mb-12 uppercase">
              CONTACT<br />
              <span className="italic text-glow-gold">CORE</span>
            </h1>
            
            <div className="space-y-16 mt-20">
              <div>
                <h4 className="font-caps text-[8px] tracking-[0.4em] text-zinc-500 mb-4 uppercase">Archive Location</h4>
                <p className="font-body text-xs tracking-widest text-zinc-300">VOID_ARCHIVE // 101 NEON BLVD, TOKYO JP</p>
              </div>
              <div>
                <h4 className="font-caps text-[8px] tracking-[0.4em] text-zinc-500 mb-4 uppercase">Voice Link</h4>
                <p className="font-body text-xs tracking-widest text-zinc-300">+81 03-XXXX-XXXX</p>
              </div>
              <div className="flex gap-8">
                <a href="#" className="font-caps text-[8px] tracking-[0.5em] text-zinc-600 hover:text-neon-purple transition-all underline decoration-white/10 underline-offset-8">TWITTER / X</a>
                <a href="#" className="font-caps text-[8px] tracking-[0.5em] text-zinc-600 hover:text-neon-purple transition-all underline decoration-white/10 underline-offset-8">INSTAGRAM</a>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="flex-1">
             <div className="glass-panel p-16 space-y-12 animate-in fade-in slide-in-from-right-8 duration-1000">
                <div className="space-y-8">
                  <div className="group">
                    <label className="font-caps text-[10px] tracking-widest text-zinc-500 mb-4 block group-focus-within:text-neon-purple transition-colors uppercase">Archival Designation (Name)</label>
                    <input 
                      type="text" 
                      className="w-full bg-transparent border-b border-white/10 py-6 font-display text-xl text-white focus:border-neon-purple focus:outline-none transition-all duration-500"
                      placeholder="ENTER ENTITY NAME"
                    />
                  </div>

                  <div className="group">
                    <label className="font-caps text-[10px] tracking-widest text-zinc-500 mb-4 block group-focus-within:text-neon-purple transition-colors uppercase">Communication Key (Email)</label>
                    <input 
                      type="email" 
                      className="w-full bg-transparent border-b border-white/10 py-6 font-display text-xl text-white focus:border-neon-purple focus:outline-none transition-all duration-500"
                      placeholder="IDENTITY@LUXE-CORE.IO"
                    />
                  </div>

                  <div className="group">
                    <label className="font-caps text-[10px] tracking-widest text-zinc-500 mb-4 block group-focus-within:text-neon-purple transition-colors uppercase">Manifesto Signal (Message)</label>
                    <textarea 
                      rows={6}
                      className="w-full bg-transparent border-b border-white/10 py-6 font-body text-sm text-zinc-400 focus:border-neon-purple focus:outline-none transition-all duration-500"
                      placeholder="INITIATING TRANSMISSION..."
                    />
                  </div>
                </div>

                <button className="w-full py-8 bg-white text-black font-caps text-xs tracking-[0.6em] hover:bg-neon-purple hover:text-white transition-all duration-700 active:scale-95 shadow-[0_0_50px_rgba(255,255,255,0.05)]">
                   SEND TRANSMISSION
                </button>
             </div>

             <div className="mt-12 flex justify-between items-center px-12">
                <p className="font-caps text-[8px] tracking-[0.4em] text-zinc-700">ENCRYPTION: AES-256 BIT ENABLED</p>
                <div className="flex gap-2">
                   {[1,2,3].map(i => <div key={i} className="w-1 h-1 bg-neon-purple rounded-full animate-pulse" />)}
                </div>
             </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
