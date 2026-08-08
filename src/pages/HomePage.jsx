import React, { useState } from 'react';
import { 
  CheckCircle2, 
  ListTodo, 
  Clock, 
  Check, 
  Filter,
  Sparkles,
  Bot,
  CalendarDays
} from 'lucide-react';
import AiScheduleGeneratorModal from '../components/AiScheduleGeneratorModal';

const SHORTCUTS = [
  'Read DBMS, write DSA course, clean room',
  'Web dev project, study OS lab, workout 30 mins',
  'Revise maths, drawing break, project meeting'
];

const CATEGORY_COLORS = {
  Study:    'bg-indigo-500/10 border-indigo-500/25 text-indigo-300',
  Work:     'bg-purple-500/10 border-purple-500/25 text-purple-300',
  Hobby:    'bg-amber-500/10 border-amber-500/25 text-amber-300',
  Health:   'bg-emerald-500/10 border-emerald-500/25 text-emerald-300',
  Personal: 'bg-slate-700/50 border-slate-600 text-slate-300',
};

const PRIORITY_COLORS = {
  High:   'bg-rose-500/15 text-rose-300 border border-rose-500/30',
  Medium: 'bg-amber-500/15 text-amber-300 border border-amber-500/30',
  Low:    'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30',
};

export default function HomePage({ tasks, onToggleTask, userRoutine, onAddGeneratedTasks }) {
  const [filterCategory, setFilterCategory] = useState('All');
  const [cumulativeInput, setCumulativeInput] = useState(
    'Today I have to read for DBMS, write DSA course, clean my room, and go for evening run'
  );
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false);

  const todayStr = new Date().toISOString().split('T')[0];
  const todaysTasks = tasks.filter(t => t.date === todayStr);
  const totalCount = todaysTasks.length;
  const completedCount = todaysTasks.filter(t => t.completed).length;
  const completionPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const filteredTasks = filterCategory === 'All'
    ? todaysTasks
    : todaysTasks.filter(t => t.category === filterCategory);

  return (
    <div className="space-y-6 pb-10">

      {/* ── HERO BANNER ── */}
      <div className="relative p-6 rounded-2xl bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900/70 border border-indigo-500/20 shadow-2xl overflow-hidden">
        <div className="absolute -top-6 -right-6 opacity-5 pointer-events-none">
          <CalendarDays size={180} />
        </div>
        <p className="inline-flex items-center gap-1.5 text-[10px] font-bold text-indigo-300 bg-indigo-500/10 px-2.5 py-1 rounded-full uppercase tracking-widest border border-indigo-500/20 mb-3">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
        <h1 className="text-2xl font-extrabold text-white mb-1">Daily Productivity Dashboard</h1>
        <p className="text-xs text-slate-400 max-w-lg">
          Type your tasks below and let AI create a smart schedule based on your profile routine — college hours, play time, and more.
        </p>
      </div>

      {/* ── CUMULATIVE INPUT + GENERATE SCHEDULE ── */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-indigo-500/20 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Bot className="w-4.5 h-4.5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-100">Cumulative Task Input & AI Schedule Generator</h2>
              <p className="text-[11px] text-slate-400">
                References your routine — College:&nbsp;
                <span className="text-amber-400 font-semibold">{userRoutine?.collegeHours || '09:00–16:00'}</span>
                &nbsp;| Play:&nbsp;
                <span className="text-amber-400 font-semibold">{userRoutine?.playTime || '17:30–19:00'}</span>
              </p>
            </div>
          </div>
          <span className="hidden sm:inline text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-bold">
            Routine-Aware AI
          </span>
        </div>

        <div className="space-y-3">
          <label className="block text-xs font-semibold text-slate-300">
            Type all your tasks for today in natural language:
          </label>
          <textarea
            rows={3}
            value={cumulativeInput}
            onChange={e => setCumulativeInput(e.target.value)}
            placeholder="e.g. Today I have to read for DBMS, write DSA course, clean my room, and go for evening run..."
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 text-xs font-medium
                       focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-all
                       leading-relaxed resize-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* Shortcut chips */}
            <div className="flex flex-wrap gap-1.5 items-center">
              <span className="text-[10px] uppercase font-bold text-slate-500 mr-1">Quick fill:</span>
              {SHORTCUTS.map((shortcut, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCumulativeInput(shortcut)}
                  className="text-[10px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slateigo-700 text-slate-300
                             border border-slate-700/60 hover:border-indigo-500/50 transition-colors"
                >
                  {shortcut}
                </button>
              ))}
            </div>

            {/* Generate button */}
            <button
              type="button"
              onClick={() => setIsGeneratorOpen(true)}
              disabled={!cumulativeInput.trim()}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700
                         hover:opacity-95 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-extrabold
                         shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all hover:scale-[1.02] shrink-0"
            >
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '3s' }} />
              <span>Generate Schedule</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── STAT CARDS ── */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 hover:border-indigo-500/30 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Tasks Today</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
              <ListTodo className="w-4 h-4 text-indigo-400" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-white font-mono">{totalCount}</span>
            <span className="text-xs text-slate-500">scheduled</span>
          </div>
          <div className="h-1 bg-slate-800 rounded-full"><div className="h-full bg-indigo-500 rounded-full" style={{ width: '100%' }} /></div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 hover:border-emerald-500/30 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Completed</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-emerald-400 font-mono">{completedCount}</span>
            <span className="text-xs text-emerald-600 font-semibold">({completionPct}%)</span>
          </div>
          <div className="h-1 bg-slate-800 rounded-full">
            <div className="h-full bg-emerald-400 rounded-full transition-all duration-700" style={{ width: `${completionPct}%` }} />
          </div>
        </div>
      </div>

      {/* ── TASKS TABLE ── */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
        {/* Table header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
              Tasks of the Day
              <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                {todaysTasks.length} items
              </span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-300">
            <Filter className="w-3.5 h-3.5 text-indigo-400" />
            <select
              value={filterCategory}
              onChange={e => setFilterCategory(e.target.value)}
              className="bg-transparent focus:outline-none text-xs text-slate-200 font-semibold cursor-pointer"
            >
              <option value="All">All Categories</option>
              <option value="Study">Study</option>
              <option value="Work">Work</option>
              <option value="Hobby">Hobby</option>
              <option value="Health">Health</option>
              <option value="Personal">Personal</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-800/60 text-slate-400 uppercase tracking-wider text-[10px] font-bold border-b border-slate-700/60">
              <tr>
                <th className="py-3 px-4 rounded-l-xl">Done</th>
                <th className="py-3 px-4">Start Time</th>
                <th className="py-3 px-4">Task</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">AI Priority</th>
                <th className="py-3 px-4 text-right rounded-r-xl">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-14 text-center">
                    <div className="flex flex-col items-center gap-3 text-slate-500">
                      <Bot className="w-12 h-12 text-slate-700" />
                      <p className="text-sm font-semibold text-slate-400">No tasks for today yet</p>
                      <p className="text-xs">
                        Type your tasks above and click&nbsp;
                        <span className="text-indigo-400 font-bold">"Generate Schedule"</span>
                        &nbsp;to create an AI-powered daily plan.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredTasks.map(task => (
                  <tr
                    key={task.id}
                    className={`hover:bg-slate-800/40 transition-colors ${task.completed ? 'opacity-55' : ''}`}
                  >
                    {/* Checkbox */}
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => onToggleTask(task.id)}
                        className={`w-6 h-6 rounded-lg flex items-center justify-center border-2 transition-all ${
                          task.completed
                            ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                            : 'border-slate-600 hover:border-indigo-400 bg-slate-800/60'
                        }`}
                      >
                        {task.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </button>
                    </td>

                    {/* Time */}
                    <td className="py-3.5 px-4 font-mono font-semibold text-slate-200 whitespace-nowrap">
                      {task.startTime}
                      <span className="text-slate-500 text-[10px] ml-1">({task.durationMins}m)</span>
                    </td>

                    {/* Title */}
                    <td className="py-3.5 px-4 font-bold text-slate-100 min-w-[200px]">
                      <div className={task.completed ? 'line-through text-slate-500' : ''}>
                        {task.title}
                      </div>
                      {task.deadline && (
                        <div className="text-[10px] text-amber-400/70 mt-0.5 font-normal">
                          ⏰ {task.deadline}
                        </div>
                      )}
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border ${CATEGORY_COLORS[task.category] || CATEGORY_COLORS.Personal}`}>
                        {task.category}
                      </span>
                    </td>

                    {/* Priority */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${PRIORITY_COLORS[task.priority] || PRIORITY_COLORS.Medium}`}>
                        🤖 {task.priority || 'Medium'}
                      </span>
                    </td>

                    {/* Action */}
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => onToggleTask(task.id)}
                        disabled={task.completed}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          task.completed
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default'
                            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md hover:shadow-indigo-500/25'
                        }`}
                      >
                        {task.completed ? '✓ Completed' : 'Mark as Done'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI GENERATED SCHEDULE EDITABLE PREVIEW MODAL */}
      <AiScheduleGeneratorModal
        isOpen={isGeneratorOpen}
        onClose={() => setIsGeneratorOpen(false)}
        cumulativeText={cumulativeInput}
        userRoutine={userRoutine || {}}
        onAcceptSchedule={newTasks => {
          onAddGeneratedTasks(newTasks);
        }}
      />
    </div>
  );
}
