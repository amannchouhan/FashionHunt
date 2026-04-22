import React from 'react';

const AdminDashboard = () => {
  return (
    <div className="space-y-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div>
        <h2 className="font-caps text-[10px] tracking-[0.5em] text-neon-purple mb-4 uppercase">System Overview</h2>
        <h1 className="font-display text-5xl text-white tracking-widest italic font-light">TELEMETRY_DASHBOARD</h1>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-1">
        {[
          { label: 'TOTAL_USERS', value: '1,284', delta: '+12%', icon: 'group' },
          { label: 'ACTIVE_REVENUE', value: '$42.8K', delta: '+5%', icon: 'payments' },
          { label: 'OPEN_ORDERS', value: '42', delta: '-8%', icon: 'package' },
          { label: 'API_REQUESTS', value: '2.4M', delta: '+22%', icon: 'api' }
        ].map((stat) => (
          <div key={stat.label} className="glass-panel p-10 hover:border-neon-purple/40 transition-all duration-700 bg-surface-container-lowest">
            <div className="flex justify-between items-start mb-8">
              <span className="material-symbols-outlined text-zinc-700 text-xl">{stat.icon}</span>
              <span className={`font-caps text-[8px] tracking-widest ${stat.delta.startsWith('+') ? 'text-green-500' : 'text-zinc-500'}`}>{stat.delta}</span>
            </div>
            <div className="font-caps text-[10px] tracking-[0.3em] text-zinc-500 mb-2 uppercase">{stat.label}</div>
            <div className="font-display text-4xl text-white tracking-widest">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Recent Activity Map Placeholder */}
      <div className="h-[400px] glass-panel bg-surface-container-lowest relative overflow-hidden flex items-center justify-center border-white/5 pb-20">
         <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--neon-purple)_0%,_transparent_70%)]" />
         <div className="text-center">
            <span className="material-symbols-outlined text-6xl text-zinc-800 mb-6 animate-pulse">radar</span>
            <p className="font-caps text-[10px] tracking-[0.4em] text-zinc-600 uppercase">Live Manufacturing Map_Offline</p>
         </div>
         
         <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end border-t border-white/5 pt-8">
            <div className="space-y-2">
               <p className="font-caps text-[8px] tracking-[0.2em] text-zinc-700 uppercase">Loom Status</p>
               <div className="flex gap-1">
                  {[1,1,1,0,1,1,1].map((s, i) => <div key={i} className={`w-8 h-1 ${s ? 'bg-neon-purple/40' : 'bg-red-900/40'}`} />)}
               </div>
            </div>
            <p className="font-caps text-[8px] tracking-[0.4em] text-zinc-700">COORD: 34.0522° N, 118.2437° W</p>
         </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
