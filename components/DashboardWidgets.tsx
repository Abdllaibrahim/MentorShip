
import React from 'react';

const Widget: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-[#1a1d2b] border border-white/5 rounded-2xl p-4 shadow-xl">
    <h4 className="text-gray-400 text-sm font-medium mb-4">{title}</h4>
    {children}
  </div>
);

export const UsageStats: React.FC = () => (
  <div className="grid grid-cols-2 gap-4">
    <Widget title="Growth Index">
      <div className="flex items-end space-x-1 h-20">
        {[40, 60, 45, 80, 55, 90, 70].map((h, i) => (
          <div 
            key={i} 
            className="flex-1 rounded-t-sm transition-all hover:bg-white" 
            style={{ 
              height: `${h}%`, 
              backgroundColor: i === 3 ? '#ccff00' : i % 2 === 0 ? '#8b5cf6' : '#3b82f6' 
            }} 
          />
        ))}
      </div>
      <div className="mt-3 text-xs text-gray-500 text-center">Last 7 Sessions</div>
    </Widget>
    <Widget title="Skill Progress">
      <div className="relative w-20 h-20 mx-auto">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-gray-800" />
          <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="6" fill="transparent" strokeDasharray="213.6" strokeDashoffset="50" className="text-[#ccff00]" strokeLinecap="round" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-bold text-white text-lg">75%</div>
      </div>
    </Widget>
  </div>
);

export const MentorProfile: React.FC = () => (
  <div className="flex items-center p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#ccff00]">
      <img src="https://picsum.photos/id/64/100/100" alt="Mentor" className="w-full h-full object-cover" />
    </div>
    <div className="ml-4">
      <h3 className="font-bold text-white">Mahbub Huru</h3>
      <p className="text-xs text-[#ccff00]">Elite Mentor • Online</p>
    </div>
    <button className="ml-auto bg-white/10 hover:bg-white/20 p-2 rounded-lg transition-colors">
      💬
    </button>
  </div>
);
