"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Layout/Navbar';
import { authAPI } from '@/lib/api';

const LoginPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await authAPI.login({ email, password });
      if (response.data.success) {
        localStorage.setItem('luxe_token', response.data.data.token);
        localStorage.setItem('luxe_user', JSON.stringify(response.data.data.user));
        router.push('/');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Initialization failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-matte-black flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-6 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-purple/10 blur-[150px] pointer-events-none" />
        
        <div className="w-full max-w-md glass-panel p-12 relative z-10 transition-all duration-1000 animate-in fade-in slide-in-from-bottom-8">
          <div className="text-center mb-12">
             <h2 className="font-caps text-[10px] tracking-[0.5em] text-zinc-600 mb-2 uppercase">Luxe Core Portal</h2>
             <h1 className="font-display text-4xl text-white tracking-widest uppercase">SIGN IN</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="p-4 bg-red-900/20 border border-red-500/50 text-red-200 font-caps text-[10px] tracking-widest text-center uppercase">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <label className="font-caps text-[10px] tracking-widest text-zinc-500 uppercase">Archive ID (Email)</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-b border-white/10 py-4 font-body text-white focus:border-neon-purple focus:outline-none transition-all duration-500"
                placeholder="identity@luxe-core.io"
              />
            </div>

            <div className="space-y-2">
              <label className="font-caps text-[10px] tracking-widest text-zinc-500 uppercase">Access Key (Password)</label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-b border-white/10 py-4 font-body text-white focus:border-neon-purple focus:outline-none transition-all duration-500"
                placeholder="••••••••"
              />
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-6 bg-white text-black font-caps text-xs tracking-[0.4em] hover:bg-neon-purple hover:text-white transition-all duration-700 active:scale-95 mt-4 disabled:opacity-50"
            >
              {loading ? 'SYNCHRONIZING...' : 'INITIALIZE SESSION'}
            </button>
          </form>

          <p className="mt-12 text-center font-body text-[10px] tracking-widest text-zinc-600 uppercase">
            New to the Framework? <Link href="/register" className="text-white hover:text-neon-purple transition-colors">Apply for Access</Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;
