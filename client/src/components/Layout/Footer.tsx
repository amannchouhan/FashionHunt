import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-matte-black pt-32 pb-16 mt-auto">
      <div className="max-w-container-max mx-auto px-12">
        <div className="flex flex-col md:flex-row justify-between items-end border-t border-white/10 pt-16">
          <div className="mb-12 md:mb-0">
            <h4 className="font-caps text-[10px] tracking-[0.6em] text-zinc-600 mb-6 uppercase">Legal Architecture</h4>
            <span className="text-white text-3xl font-display font-light tracking-[0.3em] uppercase">LUXE_CORE</span>
          </div>
          
          <div className="flex flex-col gap-8 text-right">
            <nav className="flex flex-wrap justify-end gap-12">
              <a className="font-caps text-[10px] tracking-[0.4em] text-zinc-500 hover:text-white transition-all duration-500 uppercase" href="/about">
                Manifesto
              </a>
              <a className="font-caps text-[10px] tracking-[0.4em] text-zinc-500 hover:text-white transition-all duration-500 uppercase" href="/subscriptions">
                Subscriptions
              </a>
              <a className="font-caps text-[10px] tracking-[0.4em] text-zinc-500 hover:text-white transition-all duration-500 uppercase" href="/contact">
                Support
              </a>
            </nav>
            <p className="font-caps text-[8px] tracking-[0.5em] text-zinc-700 uppercase">
              © 2026 LUXE_CORE DIGITAL FLAGSHIP. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
