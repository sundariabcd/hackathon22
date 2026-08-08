import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Clock, 
  Zap, 
  CheckCircle2, 
  Calendar, 
  FolderCheck, 
  Sparkles,
  Sun,
  GraduationCap,
  Utensils,
  Gamepad2,
  Moon,
  Save,
  Check
} from 'lucide-react';

export default function ProfilePage({ user, onUpdateRoutine }) {
  const [routine, setRoutine] = useState(user.routine || {
    wakeUpTime: "06:30",
    collegeHours: "09:00 - 16:00",
    lunchTime: "13:00 - 14:00",
    playTime: "17:30 - 19:00",
    bedTime: "23:00"
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveRoutine = (e) => {
    e.preventDefault();
    onUpdateRoutine(routine);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Page Title */}
      <div className="border-b border-slate-800 pb-4">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          User Profile & Daily Routine
          <Sparkles className="w-5 h-5 text-indigo-400" />
        </h1>
        <p className="text-xs text-slate-400">
          User basic details, AI verified insights, and fixed daily routine schedule used by AI Generator
        </p>
      </div>

      <div className="space-y-6">
        
        {/* SECTION 1: BASIC INFORMATION */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-xl">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3 text-indigo-400">
            <User className="w-5 h-5" />
            <h2 className="text-base font-bold text-slate-100 uppercase tracking-wider">
              Basic Information
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Name */}
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Full Name</span>
              <div className="text-sm font-extrabold text-white flex items-center gap-2">
                <User className="w-4 h-4 text-indigo-400" />
                <span>{user.name}</span>
              </div>
            </div>

            {/* Email */}
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Email ID</span>
              <div className="text-sm font-mono font-extrabold text-slate-200 flex items-center gap-2 truncate">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <span className="truncate">{user.email}</span>
              </div>
            </div>

            {/* Phone */}
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Phone Number</span>
              <div className="text-sm font-mono font-extrabold text-slate-200 flex items-center gap-2">
                <Phone className="w-4 h-4 text-indigo-400" />
                <span>{user.phone}</span>
              </div>
            </div>

          </div>
        </div>

        {/* SECTION 2: DAILY FIXED ROUTINE SCHEDULE (REFERENCED BY AI GENERATOR) */}
        <form onSubmit={handleSaveRoutine} className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/30 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-indigo-500/20 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
                <Sun className="w-5 h-5 text-amber-400" />
                Daily Fixed Routine Schedule
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                AI Schedule Generator on Home Page refers to these routine hours to avoid conflicts!
              </p>
            </div>

            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md flex items-center gap-1.5 transition-all"
            >
              {savedSuccess ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>Routine Saved!</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Routine</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            
            {/* Wake Up Time */}
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Sun className="w-4 h-4 text-amber-400" />
                Wake Up Time
              </label>
              <input
                type="time"
                value={routine.wakeUpTime}
                onChange={(e) => setRoutine({ ...routine, wakeUpTime: e.target.value })}
                className="w-full px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs font-mono font-bold focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* College / Work Hours */}
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-indigo-400" />
                College / Work Hours
              </label>
              <input
                type="text"
                value={routine.collegeHours}
                onChange={(e) => setRoutine({ ...routine, collegeHours: e.target.value })}
                className="w-full px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs font-mono font-bold focus:outline-none focus:border-indigo-500"
                placeholder="e.g. 09:00 - 16:00"
              />
            </div>

            {/* Lunch & Break Time */}
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Utensils className="w-4 h-4 text-emerald-400" />
                Lunch & Meal Break
              </label>
              <input
                type="text"
                value={routine.lunchTime}
                onChange={(e) => setRoutine({ ...routine, lunchTime: e.target.value })}
                className="w-full px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs font-mono font-bold focus:outline-none focus:border-indigo-500"
                placeholder="e.g. 13:00 - 14:00"
              />
            </div>

            {/* Play / Recreation Slot */}
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Gamepad2 className="w-4 h-4 text-purple-400" />
                Play / Sports / Relaxation
              </label>
              <input
                type="text"
                value={routine.playTime}
                onChange={(e) => setRoutine({ ...routine, playTime: e.target.value })}
                className="w-full px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs font-mono font-bold focus:outline-none focus:border-indigo-500"
                placeholder="e.g. 17:30 - 19:00"
              />
            </div>

            {/* Bed Time */}
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5 sm:col-span-2 lg:col-span-2">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Moon className="w-4 h-4 text-indigo-300" />
                Bed Time / Night Sleep
              </label>
              <input
                type="time"
                value={routine.bedTime}
                onChange={(e) => setRoutine({ ...routine, bedTime: e.target.value })}
                className="w-full px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs font-mono font-bold focus:outline-none focus:border-indigo-500"
              />
            </div>

          </div>
        </form>

        {/* SECTION 3: PRODUCTIVITY INSIGHTS */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-indigo-300">
              <Zap className="w-5 h-5 text-indigo-400" />
              <h2 className="text-base font-bold text-slate-100 uppercase tracking-wider">
                Productivity Insights
              </h2>
            </div>
            <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
              AI Analytics Verified
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            
            {/* 1. Best Focus Time */}
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1.5">
              <div className="flex items-center justify-between text-indigo-400">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Best Focus Time</span>
                <Clock className="w-4 h-4" />
              </div>
              <div className="text-sm font-extrabold text-white font-mono">{user.bestFocusTime}</div>
            </div>

            {/* 2. Average Focus Duration */}
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1.5">
              <div className="flex items-center justify-between text-purple-400">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Avg Focus Duration</span>
                <Zap className="w-4 h-4" />
              </div>
              <div className="text-sm font-extrabold text-white font-mono">{user.avgFocusDuration}</div>
            </div>

            {/* 3. Task Completion Rate */}
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1.5">
              <div className="flex items-center justify-between text-emerald-400">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Task Completion Rate</span>
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="text-sm font-extrabold text-emerald-400 font-mono">{user.taskCompletionRate}</div>
            </div>

            {/* 4. Most Productive Day */}
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1.5">
              <div className="flex items-center justify-between text-indigo-400">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Most Productive Day</span>
                <Calendar className="w-4 h-4" />
              </div>
              <div className="text-sm font-extrabold text-white font-mono">{user.mostProductiveDay}</div>
            </div>

            {/* 5. Most Productive Category */}
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1.5 sm:col-span-2 lg:col-span-2">
              <div className="flex items-center justify-between text-purple-400">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Most Productive Category</span>
                <FolderCheck className="w-4 h-4" />
              </div>
              <div className="text-sm font-extrabold text-purple-300 font-mono">{user.mostProductiveCategory}</div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
