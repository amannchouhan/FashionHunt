import React from 'react';
import Navbar from '@/components/Layout/Navbar';
import Footer from '@/components/Layout/Footer';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-matte-black flex flex-col">
      <Navbar />
      
      <main className="flex-1 py-32 px-12">
        <div className="max-w-4xl mx-auto space-y-32">
          {/* Header */}
          <section className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <h2 className="font-caps text-[9px] tracking-[0.8em] text-zinc-700 mb-6 uppercase">The Genesis</h2>
            <h1 className="font-display text-4xl md:text-5xl text-white font-light tracking-[0.1em] leading-tight italic">
              NOT MASS PRODUCED.<br />
              <span className="text-glow-gold">DESIGNED BY YOU.</span>
            </h1>
          </section>

          {/* Core Philosophy Section */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div className="space-y-8">
              <p className="font-body text-xl text-zinc-300 leading-relaxed tracking-wide italic">
                In an era of disposable aesthetics, Luxe Core stands as a digital atelier for the avant-garde. We believe fashion is the ultimate expression of the individual soul, not a byproduct of an algorithm.
              </p>
              <div className="w-12 h-px bg-neon-purple" />
            </div>
            
            <div className="space-y-12">
              <div className="glass-panel p-12 hover:border-white/20 transition-all duration-700">
                <h3 className="font-caps text-[10px] tracking-[0.4em] text-white mb-6 uppercase">The Precision Component</h3>
                <p className="font-body text-xs text-zinc-500 leading-relaxed tracking-widest uppercase">
                  Every thread is accounted for. Every pixel is intentional. Our framework bridges the gap between digital vision and physical reality with millimeter precision.
                </p>
              </div>
              <div className="glass-panel p-12 hover:border-white/20 transition-all duration-700">
                <h3 className="font-caps text-[10px] tracking-[0.4em] text-white mb-6 uppercase">The Ethical Engine</h3>
                <p className="font-body text-xs text-zinc-500 leading-relaxed tracking-widest uppercase">
                  Manufacturing on-demand means zero waste. We only create what you conceive. This is the new architecture of sustainable luxury.
                </p>
              </div>
            </div>
          </section>

          {/* Visual Divider */}
          <section className="py-20 border-y border-white/5 flex justify-between items-center overflow-hidden relative">
             <div className="absolute inset-0 bg-neon-purple/5 blur-3xl opacity-30 animate-pulse" />
             <div className="font-display text-9xl text-white/5 tracking-[1em] whitespace-nowrap overflow-hidden select-none italic">
               SINGULARITY • ARCHIVE • FUTURISM • DNA
             </div>
          </section>

          {/* CTA Section */}
          <section className="text-center pb-20">
             <p className="font-caps text-xs tracking-[0.3em] text-zinc-500 mb-12">Ready to initiate your digital legacy?</p>
             <a href="/studio" className="inline-block px-16 py-6 bg-white text-black font-caps text-xs tracking-[0.5em] hover:bg-neon-purple hover:text-white transition-all duration-700 active:scale-95">
                ENTER THE STUDIO
             </a>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
