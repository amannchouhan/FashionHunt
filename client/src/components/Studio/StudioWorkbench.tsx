"use client";
import React, { useState } from 'react';
import Navbar from '../Layout/Navbar';
import { customizeAPI } from '@/lib/api';

const StudioWorkbench = () => {
  const [selectedItem, setSelectedItem] = useState('T-SHIRT');
  const [customText, setCustomText] = useState('DESIGN DATA');
  const [textColor, setTextColor] = useState('#FFFFFF');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveDesign = async () => {
    setLoading(true);
    setMessage('');
    
    const formData = new FormData();
    formData.append('type', selectedItem);
    formData.append('text', customText);
    formData.append('textColor', textColor);
    if (imageFile) formData.append('image', imageFile);

    try {
      const response = await customizeAPI.saveDesign(formData);
      if (response.data.success) {
        setMessage('ARCHIVE SAVED SUCCESSFULY');
      }
    } catch (err: any) {
      setMessage(err.response?.data?.error || 'FAILED TO ARCHIVE DESIGN');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-matte-black text-white flex flex-col">
      <Navbar />
      
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* LEFT: Controls - Refined Minimalism */}
        <section className="w-full lg:w-[450px] bg-surface-container-lowest p-16 overflow-y-auto no-scrollbar">
          <div className="mb-20">
            <h2 className="font-caps text-[9px] tracking-[0.6em] text-zinc-700 mb-4 uppercase">Interface Mode 01</h2>
            <h1 className="font-display text-3xl text-white tracking-sub uppercase italic">Studio</h1>
          </div>

          <div className="space-y-16">
            {/* Cloth Type Selection */}
            <div className="space-y-6">
              <label className="font-caps text-[8px] tracking-[0.4em] text-zinc-500 uppercase">Silhouette Selection</label>
              <div className="grid grid-cols-2 gap-1 bg-white/5 p-[1px]">
                {['T-SHIRT', 'HOODIE', 'OVERSIZED', 'SWEATSHIRT'].map((type) => (
                  <button 
                    key={type}
                    onClick={() => setSelectedItem(type)}
                    className={`px-4 py-4 font-caps text-[8px] tracking-[0.3em] transition-all duration-700 ${selectedItem === type ? 'bg-white text-black' : 'bg-matte-black text-zinc-600 hover:text-white'}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Text Input */}
            <div className="space-y-6">
              <label className="font-caps text-[8px] tracking-[0.4em] text-zinc-500 uppercase">Text Integration</label>
              <input 
                type="text" 
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                className="w-full bg-transparent border-b border-white/5 py-4 font-display text-xl tracking-[0.1em] text-white focus:border-neon-purple focus:outline-none transition-all duration-700"
                placeholder="ENTER TEXT"
              />
            </div>

            {/* Color Selection */}
            <div className="space-y-6">
              <label className="font-caps text-[8px] tracking-[0.4em] text-zinc-500 uppercase">Chroma Spectrum</label>
              <div className="flex flex-wrap gap-4">
                {['#FFFFFF', '#BF40FF', '#C5A059', '#00F3FF', '#FF2D55', '#121212'].map((color) => (
                  <button 
                    key={color}
                    onClick={() => setTextColor(color)}
                    style={{ backgroundColor: color }}
                    className={`w-6 h-6 rounded-full transition-all duration-700 ${textColor === color ? 'ring-2 ring-white ring-offset-4 ring-offset-matte-black scale-110' : 'opacity-40 hover:opacity-100'}`}
                  />
                ))}
              </div>
            </div>

            {/* Image Upload */}
            <div className="space-y-6">
              <label className="font-caps text-[8px] tracking-[0.4em] text-zinc-500 uppercase">Insignia Input</label>
              <div className="relative group border-b border-white/5 hover:border-white/20 transition-all duration-700 py-6 text-center cursor-pointer">
                <input 
                  type="file" 
                  onChange={handleImageUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <p className="font-caps text-[9px] tracking-[0.4em] text-zinc-600 group-hover:text-white transition-colors">
                  {previewImage ? 'REPLACE ARCHIVE' : 'UPLOAD PNG_DNA'}
                </p>
              </div>
            </div>

            {message && (
              <div className={`p-4 font-caps text-[8px] tracking-[0.4em] text-center uppercase transition-all duration-700 ${message.includes('SUCCESS') ? 'text-green-500' : 'text-red-500'}`}>
                {message}
              </div>
            )}

            <button 
              onClick={handleSaveDesign}
              disabled={loading}
              className="w-full py-6 bg-white text-black font-caps text-[9px] tracking-[0.5em] hover:bg-neon-purple hover:text-white transition-all duration-1000 uppercase disabled:opacity-50"
            >
              {loading ? 'Archiving...' : 'Commit Design'}
            </button>
          </div>
        </section>

        {/* RIGHT: Live Preview - Perfectly Aligned */}
        <section className="flex-1 relative bg-matte-black flex items-center justify-center p-20 overflow-hidden">
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--neon-purple)_0%,_transparent_70%)]" />
          
          <div className="relative w-full max-w-xl aspect-[4/5] flex items-center justify-center">
            {/* The base silhouette container */}
            <div className="absolute inset-0 bg-zinc-900/50 backdrop-blur-3xl p-1 shadow-2xl transition-all duration-1000 border border-white/5">
              <div className="w-full h-full bg-surface-container-low flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_white_0%,_transparent_60%)]" />
                
                {/* LIVE PREVIEW CONTENT */}
                <div className="relative z-10 flex flex-col items-center justify-center p-12 text-center">
                  {previewImage && (
                    <img 
                      src={previewImage} 
                      alt="Upload" 
                      className="max-h-[140px] max-w-[140px] object-contain mb-10 mix-blend-screen opacity-80"
                    />
                  )}
                  <h2 
                    style={{ color: textColor }}
                    className="font-display text-3xl md:text-5xl tracking-[0.1em] uppercase font-light drop-shadow-2xl px-8"
                  >
                    {customText}
                  </h2>
                </div>

                <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                   <p className="font-caps text-[8px] tracking-[0.5em] text-zinc-700 uppercase">{selectedItem} // MODEL_01</p>
                </div>
              </div>
            </div>

            {/* Corner Decorative Elements - The "Human Touch" */}
            <div className="absolute top-0 left-0 w-8 h-[1px] bg-white/20" />
            <div className="absolute top-0 left-0 w-[1px] h-8 bg-white/20" />
            <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-white/20" />
            <div className="absolute bottom-0 right-0 w-[1px] h-8 bg-white/20" />
          </div>

          {/* Perspective Guides */}
          <div className="absolute top-12 left-12">
             <p className="font-caps text-[8px] tracking-[0.4em] text-zinc-800 uppercase">Live_Render_Engine // v.01</p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default StudioWorkbench;
