import React from 'react';
import Link from 'next/link';

interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
}

const TOP_PRODUCTS: Product[] = [
  { id: '1', name: 'Neo-Void Tee', category: 'Oversized Silhouette', price: '$89', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80' },
  { id: '2', name: 'Cyber-Drip Hoodie', category: 'Heavyweight Cotton', price: '$149', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80' },
  { id: '3', name: 'Ghost Shell', category: 'Limited Archive', price: '$110', image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80' },
];

const TopProducts = () => {
  return (
    <section className="py-spacing-section-padding bg-matte-black">
      <div className="px-12 mb-24 flex justify-between items-end border-b border-white/5 pb-12">
        <div>
          <h2 className="font-caps text-[9px] tracking-[0.5em] text-zinc-600 mb-6 uppercase">
            Current Archive
          </h2>
          <h3 className="font-display text-4xl font-light text-white italic tracking-sub">
            SELECTED ASSEMBLIES
          </h3>
        </div>
        <Link href="/collections" className="font-caps text-[9px] tracking-[0.4em] text-zinc-500 hover:text-white transition-colors duration-500 uppercase">
          View All DNA
        </Link>
      </div>

      <div className="flex gap-1 overflow-x-auto no-scrollbar px-12">
        {TOP_PRODUCTS.map((product) => (
          <div key={product.id} className="min-w-[420px] group cursor-pointer relative overflow-hidden">
            <div className="relative aspect-[3/4] overflow-hidden bg-zinc-900 group-hover:bg-zinc-800 transition-colors duration-1000">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover opacity-40 group-hover:opacity-70 transition-all duration-1000 ease-in-out grayscale hover:grayscale-0 transform group-hover:translate-y-[-10px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-12 left-12 flex flex-col gap-2">
                <span className="font-caps text-[8px] tracking-[0.4em] text-neon-purple uppercase opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0">
                  {product.category}
                </span>
                <h4 className="font-display text-2xl text-white tracking-[0.1em]">{product.name}</h4>
              </div>

              <div className="absolute top-12 right-12 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <span className="material-symbols-outlined text-white/40 text-xl font-light">add_circle</span>
              </div>
            </div>
            
            <div className="mt-8 flex justify-between items-center opacity-30 group-hover:opacity-100 transition-opacity duration-1000 px-2">
              <span className="font-caps text-[9px] tracking-[0.4em] text-white uppercase">{product.price}</span>
              <div className="h-[1px] w-12 bg-white/10" />
              <span className="font-caps text-[8px] tracking-[0.4em] text-zinc-600 uppercase">A.2026.1</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopProducts;
