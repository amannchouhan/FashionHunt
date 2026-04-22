"use client";
import React from 'react';
import Navbar from '@/components/Layout/Navbar';
import Footer from '@/components/Layout/Footer';

const PLANS = [
  {
    name: 'IDENTITY',
    type: 'CUSTOMER',
    price: '$0',
    frequency: 'LIFE',
    benefits: ['Standard Silhouette Access', 'Digital Archive Save', '48hr Support'],
    accent: 'zinc-500'
  },
  {
    name: 'AVANT-GARDE',
    type: 'CUSTOMER',
    price: '$29',
    frequency: 'MONTHLY',
    benefits: ['Exclusive Raw Materials', 'High-Res Digital DNA', 'Priority Loom Access', 'Early Drop Access'],
    accent: 'neon-purple',
    featured: true
  },
  {
    name: 'DIGITAL ATELIER',
    type: 'BUSINESS',
    price: '$499',
    frequency: 'MONTHLY',
    benefits: ['Full API Access', 'Custom White-labeling', 'Dedicated Manufacturing Pipe', '24/7 Concierge'],
    accent: 'soft-gold'
  }
];

const SubscriptionsPage = () => {
  return (
    <div className="min-h-screen bg-matte-black flex flex-col">
      <Navbar />
      
      <main className="flex-1 py-32 px-12">
        <div className="text-center max-w-4xl mx-auto mb-32">
           <h2 className="font-caps text-[9px] tracking-[0.8em] text-zinc-700 mb-6 uppercase">Framework Scaling</h2>
           <h1 className="font-display text-4xl md:text-5xl text-zinc-100 font-light tracking-[0.1em] leading-tight mb-12">
            CHOOSE YOUR <br />
            <span className="italic text-glow-gold">ACCESS LEVEL</span>
           </h1>
           <p className="font-body text-zinc-600 text-[10px] tracking-widest max-w-2xl mx-auto uppercase">
            From individual expression to enterprise infrastructure. Select the plan that aligns with your digital legacy.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-4 max-w-7xl mx-auto">
          {PLANS.map((plan) => (
            <div 
              key={plan.name}
              className={`relative glass-panel p-16 flex flex-col transition-all duration-700 hover:z-10 group overflow-hidden ${plan.featured ? 'border-neon-purple/40 shadow-[0_0_80px_rgba(191,64,255,0.1)]' : 'border-white/5'}`}
            >
              {plan.featured && (
                <div className="absolute top-8 right-8 bg-neon-purple text-white font-caps text-[8px] tracking-[0.3em] px-4 py-2 uppercase">Recommended</div>
              )}

              <div className="mb-16">
                <span className="font-caps text-[10px] tracking-[0.4em] text-zinc-500 mb-4 block">{plan.type}</span>
                <h3 className="font-display text-4xl text-white tracking-widest group-hover:text-neon-purple transition-colors">{plan.name}</h3>
              </div>

              <div className="mb-16">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-6xl text-white">{plan.price}</span>
                  <span className="font-caps text-[10px] tracking-widest text-zinc-600">/ {plan.frequency}</span>
                </div>
              </div>

              <ul className="flex-1 space-y-6 mb-20">
                {plan.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-4 group/item">
                    <span className="material-symbols-outlined text-xs text-zinc-700 group-hover/item:text-neon-purple transition-colors">circle</span>
                    <span className="font-body text-xs tracking-widest text-zinc-400 uppercase">{benefit}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-6 font-caps text-[10px] tracking-[0.4em] transition-all duration-700 active:scale-95 ${plan.featured ? 'bg-white text-black hover:bg-neon-purple hover:text-white' : 'bg-transparent border border-white/10 text-white hover:bg-white hover:text-black'}`}>
                UPGRADE DNA
              </button>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SubscriptionsPage;
