import React, { useState, useEffect } from 'react';
import { Zap, Clock, Sparkles } from 'lucide-react';

export default function Navbar({ user, onNavigate, currentPage, taskStats }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const formattedDate = time.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });

  // Initials avatar fallback
  const initials = user?.name
    ? user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  return (
    <header className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur-lg border-b border-slate-800/80 px-4 lg:px-8 py-3 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* App Logo */}
        <div 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div className="hidden sm:block">
            <div className="font-extrabold text-xl tracking-tight">
              <span className="text-white">TaskPulse</span>
              <span className="text-indigo-400">.AI</span>
            </div>
            <p className="text-[10px] text-slate-500 font-medium leading-none">Smart Productivity System</p>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          
          {/* Live Time & Date Pill */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/90 border border-slate-700/60 text-slate-300 text-xs font-mono">
            <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse shrink-0" />
            <span className="font-bold text-white">{formattedTime}</span>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <span className="hidden sm:inline text-slate-400">{formattedDate}</span>
          </div>

          {/* WHAT SHOULD I DO NOW BUTTON */}
          <button
            onClick={() => onNavigate('what-next')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all shadow-md
              ${currentPage === 'what-next'
                ? 'bg-amber-500 text-slate-950 shadow-amber-500/30 scale-[1.02]'
                : 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 hover:opacity-95 shadow-amber-500/20 hover:scale-[1.03]'
              }`}
          >
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '3s' }} />
            <span className="hidden sm:inline">What Should I Do Now?</span>
            <span className="sm:hidden">AI</span>
          </button>

          {/* User Avatar */}
          <button
            onClick={() => onNavigate('profile')}
            title={`${user?.name || 'Profile'} — Click to view profile`}
            className="flex items-center justify-center shrink-0 hover:ring-2 hover:ring-indigo-500/60 transition-all rounded-full"
          >
            {user?.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.name}
                onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-500/40"
              />
            ) : null}
            <div
              style={{ display: user?.avatarUrl ? 'none' : 'flex' }}
              className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 items-center justify-center ring-2 ring-indigo-500/40"
            >
              <span className="text-white text-xs font-extrabold">{initials}</span>
            </div>
          </button>

        </div>
      </div>
    </header>
  );
}
