
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import { MentorProfile, UsageStats } from './components/DashboardWidgets';

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen text-slate-200 selection:bg-purple-500/30">
      {/* Mobile Sidebar Toggle */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed top-6 right-6 z-50 p-3 bg-[#12141f] border border-white/10 rounded-2xl shadow-2xl text-[#ccff00]"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isSidebarOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
        </svg>
      </button>

      {/* Sidebar - responsive visibility */}
      <div className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} transition-transform duration-300 fixed z-40`}>
        <Sidebar />
      </div>
      
      {/* Main Content */}
      <main className="lg:ml-72 min-h-screen p-6 md:p-12 lg:p-16">
        {/* Branding Header - Centered as requested */}
        <div className="max-w-4xl mx-auto mb-16 text-center animate-in fade-in slide-in-from-top-4 duration-1000">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-black uppercase tracking-[0.3em] animate-pulse">
            Next-Gen AI Guidance
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-none">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-blue-400 to-cyan-400 drop-shadow-sm">
              MentorShip
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed">
            Your AI Mentor to Discover Goals and Build Your Future
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-10">
          
          {/* Main Chat Column - Centered */}
          <div className="xl:col-span-8 space-y-8 order-2 xl:order-1">
            <ChatInterface />
          </div>

          {/* Widgets Column */}
          <div className="xl:col-span-4 space-y-8 order-1 xl:order-2">
            <section className="animate-in fade-in slide-in-from-right-8 duration-700">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-black text-white uppercase tracking-wider">Metrics</h2>
                <div className="flex space-x-1">
                  <div className="w-1.5 h-1.5 bg-gray-700 rounded-full" />
                  <div className="w-1.5 h-1.5 bg-[#ccff00] rounded-full" />
                </div>
              </div>
              <UsageStats />
            </section>

            <section className="animate-in fade-in slide-in-from-right-8 duration-1000">
              <h2 className="text-xl font-black text-white uppercase tracking-wider mb-6">Active Mentor</h2>
              <MentorProfile />
            </section>

            {/* Billing/Wallet Summary */}
            <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-[#ccff00]/10 via-black/40 to-black/20 border border-white/5 relative overflow-hidden group">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#ccff00]/10 rounded-full blur-3xl group-hover:bg-[#ccff00]/20 transition-all duration-700" />
              <h3 className="text-sm font-black text-gray-500 uppercase tracking-widest mb-3">Goal Progress</h3>
              <p className="text-5xl font-black text-white mb-8 tracking-tighter">
                <span className="text-gray-600 text-3xl">%</span>85<span className="text-[#ccff00]">.4</span>
              </p>
              <button className="w-full py-4 bg-[#ccff00] hover:bg-[#e6ff80] text-black font-black uppercase tracking-widest rounded-2xl transition-all shadow-xl shadow-[#ccff00]/10 active:scale-95">
                Set New Goal
              </button>
            </div>

            {/* Recent Activity */}
            <div className="bg-white/5 backdrop-blur-xl rounded-[2.5rem] border border-white/5 p-8">
               <h4 className="text-white font-black uppercase tracking-wider mb-6 text-sm">Recent Sessions</h4>
               <div className="space-y-6">
                 {[
                   { name: 'Future Planning', date: 'Today, 4:20 pm', tag: 'High priority' },
                   { name: 'Career Roadmap', date: 'Yesterday, 2:10 pm', tag: 'Completed' },
                   { name: 'Skill Gap Analysis', date: '15 Apr, 9:00 am', tag: 'In Progress' },
                 ].map((t, i) => (
                   <div key={i} className="flex items-center justify-between group cursor-pointer hover:bg-white/5 p-2 -m-2 rounded-xl transition-all">
                     <div className="flex items-center space-x-4">
                       <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-lg grayscale group-hover:grayscale-0 transition-all">
                         ✨
                       </div>
                       <div>
                         <p className="text-xs font-bold text-gray-200 group-hover:text-white">{t.name}</p>
                         <p className="text-[10px] text-gray-600 font-medium">{t.date}</p>
                       </div>
                     </div>
                     <span className="text-[9px] font-black text-gray-500 uppercase tracking-tighter">
                       {t.tag}
                     </span>
                   </div>
                 ))}
               </div>
            </div>

          </div>
        </div>

        {/* Footer */}
        <footer className="max-w-6xl mx-auto mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-gray-600 text-[10px] font-bold uppercase tracking-widest">
          <div>&copy; {new Date().getFullYear()} MentorShip Platform</div>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Help</a>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
