import React from 'react';
import { 
  User, 
  Calendar, 
  Bell, 
  Bot, 
  Edit3, 
  LogOut, 
  Home, 
  History,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

export default function Sidebar({ currentPage, onNavigate, onOpenReminder, onLogout, pendingCount }) {
  
  const navItems = [
    {
      id: 'home',
      label: 'Home Dashboard',
      icon: Home,
      badge: null
    },
    {
      id: 'profile',
      label: 'Profile & Insights',
      icon: User,
      badge: null
    },
    {
      id: 'schedule',
      label: 'Schedule (Add Task)',
      icon: Calendar,
      badge: null
    },
    {
      id: 'history',
      label: 'Task History',
      icon: History,
      badge: 'Past Dates'
    },
    {
      id: 'reminder',
      label: 'Reminders',
      icon: Bell,
      badge: pendingCount > 0 ? `${pendingCount} Left` : null,
      isAction: true,
      onClick: onOpenReminder
    },
    {
      id: 'ai-recommendations',
      label: 'AI Recommendation',
      icon: Bot,
      badge: 'Graph'
    },
    {
      id: 'task-edit',
      label: 'Task Edit (CRUD)',
      icon: Edit3,
      badge: 'Manage'
    }
  ];

  return (
    <aside className="w-full lg:w-64 bg-slate-900/90 border-r border-slate-800 p-4 flex flex-col justify-between shrink-0">
      <div className="space-y-6">
        
        {/* Dashboard Title Header */}
        <div className="px-3 pt-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Dashboard Control</h3>
          <p className="text-[11px] text-slate-500 mt-0.5">Navigation & task management</p>
        </div>

        {/* Navigation List */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.isAction && item.onClick) {
                    item.onClick();
                  } else {
                    onNavigate(item.id);
                  }
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-xs transition-all ${
                  isActive
                    ? 'bg-indigo-600/15 text-indigo-300 border border-indigo-500/30 font-semibold shadow-inner'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                
                <div className="flex items-center gap-1.5">
                  {item.badge && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      item.id === 'reminder'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />}
                </div>
              </button>
            );
          })}
        </nav>

      </div>

      {/* Logout Action at Bottom */}
      <div className="pt-4 border-t border-slate-800 space-y-2">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-xs text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/20 border border-transparent transition-all"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout Session</span>
        </button>
        
        <div className="flex items-center gap-1.5 px-2 text-[10px] text-slate-500 font-mono">
          <ShieldCheck className="w-3 h-3 text-emerald-400" />
          <span>TaskPulse Architecture v1.1</span>
        </div>
      </div>
    </aside>
  );
}
