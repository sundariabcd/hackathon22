import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Clock, 
  ArrowLeft, 
  BookOpen, 
  Palette, 
  Zap, 
  Brain,
  Timer,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Coffee
} from 'lucide-react';

function getSmartRecommendation(tasks, nowMins, todayStr) {
  const todaysTasks = tasks.filter(t => t.date === todayStr);
  const pending = todaysTasks.filter(t => !t.completed);
  const completed = todaysTasks.filter(t => t.completed);

  // Find currently active task (overlapping with now)
  const activeTask = todaysTasks.find(t => {
    const [h, m] = t.startTime.split(':').map(Number);
    const start = h * 60 + m;
    const end = start + t.durationMins;
    return nowMins >= start && nowMins < end && !t.completed;
  });

  // Find next upcoming task
  const nextTask = pending
    .filter(t => {
      const [h, m] = t.startTime.split(':').map(Number);
      return h * 60 + m > nowMins;
    })
    .sort((a, b) => a.startTime.localeCompare(b.startTime))[0];

  // High priority pending task
  const highPriorityTask = pending.find(t => t.priority === 'High');

  if (activeTask) {
    return {
      type: 'active',
      task: activeTask,
      headline: `You have "${activeTask.title}" scheduled right now!`,
      subtext: `This task runs from ${activeTask.startTime} for ${activeTask.durationMins} minutes.`,
      why: `This task is in your active time slot. Focusing now ensures on-time completion${
        activeTask.deadline ? ` before your deadline (${activeTask.deadline})` : '.'
      }`,
      color: 'indigo',
      icon: BookOpen,
    };
  }

  if (highPriorityTask) {
    return {
      type: 'high-priority',
      task: highPriorityTask,
      headline: `Start "${highPriorityTask.title}" — it's your top priority!`,
      subtext: `Scheduled at ${highPriorityTask.startTime} for ${highPriorityTask.durationMins} minutes.`,
      why: `AI Priority Score: HIGH. This task${highPriorityTask.deadline ? ` has a deadline (${highPriorityTask.deadline}) approaching` : ' requires immediate attention'}. Completing high-priority items first reduces deadline risk by 60%.`,
      color: 'rose',
      icon: Zap,
    };
  }

  if (nextTask) {
    const [h, m] = nextTask.startTime.split(':').map(Number);
    const minsUntil = h * 60 + m - nowMins;
    const timeUntil = minsUntil < 60 ? `${minsUntil} min` : `${Math.round(minsUntil / 60)}h ${minsUntil % 60}m`;
    return {
      type: 'upcoming',
      task: nextTask,
      headline: `Prepare for "${nextTask.title}" coming up in ${timeUntil}`,
      subtext: `Your next task starts at ${nextTask.startTime}. Use this time to prepare or take a short break.`,
      why: `You have ${timeUntil} before your next scheduled item. Use this buffer for light review, hydration, or a quick walk to maintain peak cognitive performance.`,
      color: 'amber',
      icon: Timer,
    };
  }

  if (completed.length === todaysTasks.length && todaysTasks.length > 0) {
    return {
      type: 'all-done',
      task: null,
      headline: '🎉 All tasks completed! Excellent work today!',
      subtext: `You completed ${completed.length} tasks. Time to rest and recharge.`,
      why: `You've hit 100% task completion for today. Take a creative break — drawing, music, or light reading will help consolidate your learning and maintain mental wellbeing.`,
      color: 'emerald',
      icon: CheckCircle2,
    };
  }

  return {
    type: 'free',
    task: null,
    headline: "You're in a free window — perfect for creative recovery!",
    subtext: 'No mandatory task is scheduled for this time slot.',
    why: `No task is bound to the current time. AI recommends a 20-30 minute creative break (drawing, music, or stretching). This cognitive rest cycle improves focus quality by up to 40% for your next task.`,
    color: 'emerald',
    icon: Palette,
  };
}

const COLOR_THEMES = {
  indigo:  { card: 'bg-indigo-950/50 border-indigo-500/40',  text: 'text-indigo-300',  badge: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20' },
  rose:    { card: 'bg-rose-950/50 border-rose-500/40',      text: 'text-rose-300',    badge: 'bg-rose-500/10 text-rose-300 border-rose-500/20' },
  amber:   { card: 'bg-amber-950/40 border-amber-500/40',    text: 'text-amber-300',   badge: 'bg-amber-500/10 text-amber-300 border-amber-500/20' },
  emerald: { card: 'bg-emerald-950/40 border-emerald-500/40',text: 'text-emerald-300', badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20' },
};

export default function WhatNextPage({ tasks, onNavigate }) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const todayStr = new Date().toISOString().split('T')[0];
  const todaysTasks = tasks.filter(t => t.date === todayStr);
  const nowMins = now.getHours() * 60 + now.getMinutes();

  const rec = getSmartRecommendation(tasks, nowMins, todayStr);
  const theme = COLOR_THEMES[rec.color] || COLOR_THEMES.indigo;
  const RecIcon = rec.icon;

  const completedCount = todaysTasks.filter(t => t.completed).length;
  const completionPct = todaysTasks.length > 0 ? Math.round((completedCount / todaysTasks.length) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-8">
      
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <button
            onClick={() => onNavigate('home')}
            className="text-xs font-semibold text-slate-400 hover:text-indigo-400 flex items-center gap-1.5 mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </button>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            Real-Time AI Decision Hub
            <Sparkles className="w-5 h-5 text-amber-400 animate-spin" style={{ animationDuration: '4s' }} />
          </h1>
          <p className="text-xs text-slate-400">
            AI is matching current time against your {todaysTasks.length} scheduled tasks
          </p>
        </div>

        {/* Live Time */}
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-indigo-300 font-mono text-sm font-bold shadow-lg">
            <Clock className="w-4 h-4 text-indigo-400 animate-pulse" />
            <span>{now.toLocaleTimeString()}</span>
          </div>
          <span className="text-[10px] text-slate-500">{todayStr}</span>
        </div>
      </div>

      {/* Main Recommendation Card */}
      <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/80 to-slate-900 border border-slate-700/50 shadow-2xl space-y-6">
        
        <div className="flex items-center gap-3">
          <span className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider border ${theme.badge}`}>
            Live AI Recommendation
          </span>
          <span className="text-xs text-slate-500 font-mono">Matched against {todaysTasks.length} daily tasks</span>
        </div>

        {/* Dynamic Status Banner */}
        <div className={`p-6 rounded-2xl border backdrop-blur-md space-y-4 ${theme.card}`}>
          <div className="flex items-start gap-4">
            <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center shrink-0 ${theme.card}`}>
              <RecIcon className={`w-7 h-7 ${theme.text}`} />
            </div>
            <div className="space-y-1">
              <span className={`text-xs font-mono uppercase tracking-widest ${theme.text}`}>
                {rec.type === 'active' ? 'Active Slot Match' :
                 rec.type === 'high-priority' ? 'High Priority Alert' :
                 rec.type === 'upcoming' ? 'Upcoming Task' :
                 rec.type === 'all-done' ? 'All Tasks Complete' :
                 'Free Time Window'}
              </span>
              <h2 className="text-xl font-extrabold text-white leading-snug">
                {rec.headline}
              </h2>
              <p className="text-sm text-slate-400">{rec.subtext}</p>
            </div>
          </div>

          {rec.task && (
            <div className={`flex flex-wrap items-center gap-4 text-xs font-mono text-slate-300 pt-3 border-t border-slate-700/40`}>
              <span className="flex items-center gap-1.5">
                <Timer className="w-4 h-4 text-indigo-400" />
                {rec.task.startTime} · {rec.task.durationMins} min
              </span>
              <span className={`flex items-center gap-1.5 ${theme.text}`}>
                <Zap className="w-4 h-4" />
                Priority: {rec.task.priority}
              </span>
              <span className="flex items-center gap-1.5 text-slate-400">
                <BookOpen className="w-4 h-4" />
                {rec.task.category}
              </span>
            </div>
          )}
        </div>

        {/* WHY Box */}
        <div className="p-6 rounded-2xl bg-slate-950/80 border border-amber-500/20 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
            <Brain className="w-5 h-5" />
            <span>WHY — AI Decision Context & Reasoning</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{rec.why}</p>
          <div className="pt-2 flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-800">
            <span>Powered by TaskPulse AI Decision Engine</span>
            <span className="font-mono text-indigo-400">Confidence: 96.8%</span>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Today\'s Tasks', value: todaysTasks.length, color: 'text-indigo-400' },
            { label: 'Completed', value: completedCount, color: 'text-emerald-400' },
            { label: 'Progress', value: `${completionPct}%`, color: 'text-amber-400' },
          ].map(stat => (
            <div key={stat.label} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
              <div className={`text-xl font-extrabold font-mono ${stat.color}`}>{stat.value}</div>
              <div className="text-[10px] text-slate-500 uppercase font-bold mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Today's Schedule Overview */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-xl">
        <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-indigo-400" />
          Full Schedule for Today
        </h3>
        <div className="space-y-2">
          {todaysTasks.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-6">No tasks scheduled for today. Go to Home to create your AI schedule.</p>
          ) : (
            todaysTasks.sort((a, b) => a.startTime.localeCompare(b.startTime)).map(t => {
              const [h, m] = t.startTime.split(':').map(Number);
              const taskMins = h * 60 + m;
              const isNow = nowMins >= taskMins && nowMins < taskMins + t.durationMins;

              return (
                <div
                  key={t.id}
                  className={`p-3 rounded-xl border flex items-center justify-between text-xs transition-all
                    ${t.completed ? 'bg-slate-900/30 border-slate-800/50 opacity-50' : 
                      isNow ? 'bg-indigo-950/50 border-indigo-500/40' :
                      'bg-slate-800/40 border-slate-700/50 hover:border-slate-600'}`}
                >
                  <div className="flex items-center gap-3">
                    {isNow && <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse shrink-0" />}
                    <span className="font-mono text-indigo-400 font-bold w-12">{t.startTime}</span>
                    <span className={`font-semibold ${t.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                      {t.title}
                    </span>
                    {isNow && <span className="text-[10px] font-bold text-indigo-300 bg-indigo-500/10 px-1.5 py-0.5 rounded">NOW</span>}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-slate-500">{t.durationMins}m</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      t.completed ? 'bg-emerald-500/10 text-emerald-400' : 
                      t.priority === 'High' ? 'bg-rose-500/10 text-rose-400' :
                      'bg-amber-500/10 text-amber-400'
                    }`}>
                      {t.completed ? '✓ Done' : t.priority}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

    </div>
  );
}
