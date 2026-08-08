import React from 'react';
import { X, Bell, Clock, AlertTriangle, CheckCircle2, Calendar } from 'lucide-react';

export default function ReminderModal({ isOpen, onClose, tasks, onToggleTask }) {
  if (!isOpen) return null;

  const todayStr = new Date().toISOString().split('T')[0];
  const pendingToday = tasks.filter(t => t.date === todayStr && !t.completed);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Bell className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                Remaining Tasks of the Day
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {pendingToday.length} Pending
                </span>
              </h3>
              <p className="text-xs text-slate-400">Stay on top of your schedule before end of day</p>
            </div>
          </div>
          
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Remaining Task List */}
        <div className="p-5 max-h-[60vh] overflow-y-auto space-y-3">
          {pendingToday.length === 0 ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-semibold text-slate-200">Awesome! All tasks for today are completed.</h4>
              <p className="text-xs text-slate-400">Take a break or schedule new tasks for tomorrow.</p>
            </div>
          ) : (
            pendingToday.map((task) => (
              <div 
                key={task.id}
                className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:border-indigo-500/40 transition-all flex items-start justify-between gap-3"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      task.priority === 'High' 
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : task.priority === 'Medium'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    }`}>
                      {task.priority} Priority
                    </span>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-700 text-slate-300">
                      {task.category}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-100">{task.title}</h4>
                  
                  <div className="flex items-center gap-4 text-xs text-slate-400 font-mono">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-indigo-400" />
                      {task.startTime} ({task.durationMins} mins)
                    </span>
                    {task.deadline && (
                      <span className="flex items-center gap-1 text-amber-300">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        {task.deadline}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => onToggleTask(task.id)}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-all shrink-0"
                >
                  Mark Done
                </button>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950/60 border-t border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-indigo-400" />
            Today's Date: {new Date().toLocaleDateString()}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors"
          >
            Close Reminders
          </button>
        </div>

      </div>
    </div>
  );
}
