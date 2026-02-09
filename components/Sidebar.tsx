
import React from 'react';

const SidebarItem: React.FC<{ icon: string; label: string; active?: boolean }> = ({ icon, label, active }) => (
  <div className={`flex items-center space-x-4 p-4 rounded-2xl cursor-pointer transition-all duration-300 group ${active ? 'bg-white/10 text-white shadow-xl shadow-black/20' : 'text-gray-500 hover:bg-white/5 hover:text-white'}`}>
    <span className={`text-xl group-hover:scale-110 transition-transform ${active ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'}`}>{icon}</span>
    <span className="font-bold text-sm tracking-tight">{label}</span>
    {active && <div className="ml-auto w-1.5 h-6 bg-[#ccff00] rounded-full shadow-[0_0_10px_#ccff00]" />}
  </div>
);

const Sidebar: React.FC = () => {
  return (
    <aside className="w-72 h-screen bg-[#0f111a] border-r border-white/5 p-8 flex flex-col relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-purple-500/5 to-transparent pointer-events-none" />

      <div className="flex items-center space-x-3 mb-16 relative z-10">
        <div className="w-10 h-10 bg-gradient-to-tr from-purple-600 to-blue-500 rounded-xl flex items-center justify-center font-black text-white italic shadow-lg shadow-purple-500/20">
          M
        </div>
        <span className="text-2xl font-black tracking-tighter text-white">MentorShip</span>
      </div>

      <nav className="flex flex-col space-y-3 flex-grow relative z-10">
        <SidebarItem icon="⚡" label="Dashboard" active />
        <SidebarItem icon="🧭" label="Roadmaps" />
        <SidebarItem icon="🎯" label="Life Goals" />
        <SidebarItem icon="💎" label="Premium" />
        <SidebarItem icon="⚙️" label="Account" />
      </nav>

      <div className="mt-auto relative z-10">
        <div className="p-6 bg-gradient-to-br from-white/5 to-transparent rounded-3xl border border-white/10 group cursor-pointer hover:border-[#ccff00]/30 transition-all">
          <div className="flex items-center space-x-2 mb-3">
             <div className="w-2 h-2 rounded-full bg-[#ccff00] animate-pulse" />
             <div className="text-[10px] text-[#ccff00] font-black uppercase tracking-widest">Beta Access</div>
          </div>
          <p className="text-xs text-gray-400 font-medium leading-relaxed group-hover:text-gray-200 transition-colors">New: Advanced Reasoning models are now available for all pro users.</p>
        </div>
        
        <div className="mt-8 flex items-center space-x-4 px-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border border-white/10 flex items-center justify-center text-lg">
            👤
          </div>
          <div>
            <p className="text-xs font-black text-white">User Account</p>
            <p className="text-[10px] text-gray-600 font-bold uppercase">Free Tier</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
