"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Layout/Navbar';
import { authAPI } from '@/lib/api';

const RegisterPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'USER'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authAPI.register(formData);
      if (response.data.success) {
        localStorage.setItem('luxe_token', response.data.data.token);
        localStorage.setItem('luxe_user', JSON.stringify(response.data.data.user));
        router.push('/');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-matte-black flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-soft-gold/10 blur-[150px] pointer-events-none" />
        
        <div className="w-full max-w-md glass-panel p-12 relative z-10 transition-all duration-1000 animate-in fade-in slide-in-from-bottom-8">
          <div className="text-center mb-12">
             <h2 className="font-caps text-[10px] tracking-[0.5em] text-zinc-600 mb-2 uppercase">Luxe Core Entry</h2>
             <h1 className="font-display text-4xl text-white tracking-widest uppercase">REGISTER</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-900/20 border border-red-500/50 text-red-200 font-caps text-[10px] tracking-widest text-center uppercase">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <label className="font-caps text-[10px] tracking-widest text-zinc-500 uppercase">Entity Name</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-transparent border-b border-white/10 py-4 font-body text-white focus:border-neon-purple focus:outline-none transition-all duration-500"
                placeholder="YOUR NAME"
              />
            </div>

            <div className="space-y-2">
              <label className="font-caps text-[10px] tracking-widest text-zinc-500 uppercase">Archive ID (Email)</label>
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-transparent border-b border-white/10 py-4 font-body text-white focus:border-neon-purple focus:outline-none transition-all duration-500"
                placeholder="identity@luxe-core.io"
              />
            </div>

            <div className="space-y-2">
              <label className="font-caps text-[10px] tracking-widest text-zinc-500 uppercase">Access Key (Password)</label>
              <input 
                type="password" 
                required
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full bg-transparent border-b border-white/10 py-4 font-body text-white focus:border-neon-purple focus:outline-none transition-all duration-500"
                placeholder="••••••••"
              />
            </div>

            <div className="space-y-2">
              <label className="font-caps text-[10px] tracking-widest text-zinc-500 uppercase">Operational Role</label>
              <select 
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
                className="w-full bg-transparent border-b border-white/10 py-4 font-caps text-xs tracking-widest text-white focus:border-neon-purple focus:outline-none transition-all duration-500 appearance-none cursor-pointer"
              >
                <option value="USER" className="bg-matte-black">STANDARD USER</option>
                <option value="BUSINESS" className="bg-matte-black">BUSINESS CLIENT</option>
              </select>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-6 bg-white text-black font-caps text-xs tracking-[0.4em] hover:bg-soft-gold hover:text-white transition-all duration-700 active:scale-95 mt-4 disabled:opacity-50"
            >
              {loading ? 'ARCHIVING...' : 'CREATE ARCHIVE'}
            </button>
          </form>

          <p className="mt-12 text-center font-body text-[10px] tracking-widest text-zinc-600 uppercase">
            Already have an Archive? <Link href="/login" className="text-white hover:text-neon-purple transition-colors">Sign In</Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default RegisterPage;
