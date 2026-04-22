import Navbar from "@/components/Layout/Navbar";
import Hero from "@/components/Home/Hero";
import TopProducts from "@/components/Home/TopProducts";
import Footer from "@/components/Layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-matte-black selection:bg-neon-purple selection:text-stark-white">
      <Navbar />
      <Hero />
      
      {/* Brand Section - Manifesto Teaser */}
      <section className="py-spacing-section-padding px-12 border-y border-white/5 bg-matte-black/50 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-neon-purple/5 to-transparent pointer-events-none" />
        <div className="max-w-4xl">
          <h2 className="font-caps text-[10px] tracking-[0.8em] text-zinc-500 mb-12 uppercase">
            Singularity in Manufacturing
          </h2>
          <p className="font-display text-4xl md:text-6xl text-white font-light leading-[1.3] mb-12 italic mix-blend-difference">
            We don't believe in mass production. <br />
            <span className="text-zinc-600 block mt-4">Every piece is an extension of the soul.</span>
          </p>
          <div className="flex items-center gap-12">
            <div className="w-24 h-[1px] bg-white/20" />
            <p className="font-body text-xs tracking-widest text-zinc-500 uppercase">
              Archival Materials • Ethical Craft • Digital DNA
            </p>
          </div>
        </div>
      </section>

      <TopProducts />

      {/* Futuristic Feature Grid */}
      <section className="px-12 py-32 bg-matte-black grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-panel p-12 hover:border-zinc-500 transition-all duration-700 group">
          <span className="material-symbols-outlined text-neon-purple text-3xl mb-8 group-hover:scale-110 transition-transform">view_in_ar</span>
          <h4 className="font-display text-2xl text-white mb-6 tracking-widest uppercase">Live 3D Preview</h4>
          <p className="font-body text-zinc-500 text-sm leading-relaxed tracking-wider opacity-70 group-hover:opacity-100 transition-opacity">
            Experience your designs in high-fidelity spatial renders before they ever touch the loom.
          </p>
        </div>
        <div className="glass-panel p-12 hover:border-zinc-500 transition-all duration-700 group">
          <span className="material-symbols-outlined text-neon-purple text-3xl mb-8 group-hover:scale-110 transition-transform">architecture</span>
          <h4 className="font-display text-2xl text-white mb-6 tracking-widest uppercase">Precise Control</h4>
          <p className="font-body text-zinc-500 text-sm leading-relaxed tracking-wider opacity-70 group-hover:opacity-100 transition-opacity">
            Fine-tuned typography and placement engines ensure your identity is perfectly mirrored.
          </p>
        </div>
        <div className="glass-panel p-12 hover:border-zinc-500 transition-all duration-700 group">
          <span className="material-symbols-outlined text-neon-purple text-3xl mb-8 group-hover:scale-110 transition-transform">api</span>
          <h4 className="font-display text-2xl text-white mb-6 tracking-widest uppercase">Connected Era</h4>
          <p className="font-body text-zinc-500 text-sm leading-relaxed tracking-wider opacity-70 group-hover:opacity-100 transition-opacity">
            Business integration through our proprietary API. The platform for the next generation of brands.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
