import React from 'react';
import Link from 'next/link';

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-matte-black text-white flex">
      {/* Sidebar */}
      <aside className="w-80 border-r border-white/5 bg-surface-container-lowest p-12 flex flex-col fixed h-full">
        <div className="mb-20">
          <Link href="/" className="font-display text-xl tracking-[0.4em] text-white">
            LUXE_CORE<span className="text-[10px] block text-zinc-600 mt-2 tracking-widest font-caps font-normal">ADMIN_OS_v1</span>
          </Link>
        </div>

        <nav className="flex-1 space-y-12">
          <div>
            <h4 className="font-caps text-[8px] tracking-[0.4em] text-zinc-700 mb-6 uppercase">Telemetry</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/admin" className="flex items-center gap-4 text-xs font-caps tracking-widest text-zinc-400 hover:text-neon-purple transition-all group">
                   <span className="material-symbols-outlined text-sm opacity-20 group-hover:opacity-100">monitoring</span>
                   ANALYTICS
                </Link>
              </li>
              <li>
                <Link href="/admin/users" className="flex items-center gap-4 text-xs font-caps tracking-widest text-zinc-400 hover:text-neon-purple transition-all group">
                   <span className="material-symbols-outlined text-sm opacity-20 group-hover:opacity-100">group</span>
                   USER ARCHIVE
                </Link>
              </li>
              <li>
                <Link href="/admin/orders" className="flex items-center gap-4 text-xs font-caps tracking-widest text-zinc-400 hover:text-neon-purple transition-all group">
                   <span className="material-symbols-outlined text-sm opacity-20 group-hover:opacity-100">list_alt</span>
                   ORDER QUEUE
                </Link>
              </li>
            </ul>
          </div>

          <div>
             <h4 className="font-caps text-[8px] tracking-[0.4em] text-zinc-700 mb-6 uppercase">System</h4>
             <ul className="space-y-4">
                <li>
                  <Link href="/admin/settings" className="flex items-center gap-4 text-xs font-caps tracking-widest text-zinc-400 hover:text-neon-purple transition-all group">
                     <span className="material-symbols-outlined text-sm opacity-20 group-hover:opacity-100">settings</span>
                     CORE_CONFIG
                  </Link>
                </li>
             </ul>
          </div>
        </nav>

        <div className="pt-12 border-t border-white/5">
           <Link href="/logout" className="flex items-center gap-4 text-[10px] font-caps tracking-[0.4em] text-zinc-600 hover:text-red-500 transition-colors uppercase">
              <span className="material-symbols-outlined text-sm">logout</span>
              Terminate Session
           </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-80 p-20 bg-matte-black h-screen overflow-y-auto no-scrollbar">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
