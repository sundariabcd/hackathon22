import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  Plus, 
  Clock, 
  Check, 
  Sparkles,
  BookOpen
} from 'lucide-react';

export default function SchedulePage({ tasks, onAddTask }) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const tasksForSelectedDate = tasks.filter(t => t.date === selectedDate);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            Schedule & Add Tasks
            <CalendarIcon className="w-5 h-5 text-indigo-400" />
          </h1>
          <p className="text-xs text-slate-400">
            Pick a date and add fresh tasks for that day
          </p>
        </div>

        <button
          onClick={() => onAddTask(selectedDate)}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:opacity-95 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all shrink-0 hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4" />
          <span>Add Fresh Task for {selectedDate}</span>
        </button>
      </div>

      {/* Calendar Date Picker Strip */}
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <CalendarIcon className="w-4 h-4 text-indigo-400" />
            Select Calendar Date
          </span>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-3.5 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 text-xs font-mono focus:outline-none focus:border-indigo-500 cursor-pointer"
          />
        </div>

        {/* Quick Date Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {getQuickDates().map((d) => (
            <button
              key={d.iso}
              onClick={() => setSelectedDate(d.iso)}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                selectedDate === d.iso
                  ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold shadow-md shadow-indigo-600/20'
                  : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700/60'
              }`}
            >
              {d.label} ({d.formatted})
            </button>
          ))}
        </div>
      </div>

      {/* Tasks Table Preview for Selected Date */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <span>Scheduled Items for {selectedDate}</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                {tasksForSelectedDate.length} items
              </span>
            </h2>
            <p className="text-xs text-slate-400">Click "Add Fresh Task" to schedule new entries</p>
          </div>

          <button
            onClick={() => onAddTask(selectedDate)}
            className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 text-xs font-bold border border-slate-700 transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Task</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-800/60 text-slate-400 uppercase tracking-wider text-[10px] font-bold border-b border-slate-700/60">
              <tr>
                <th className="py-3 px-4 rounded-l-xl">Start Time</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">Task Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 rounded-r-xl">AI Priority</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {tasksForSelectedDate.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-slate-400">
                    No tasks scheduled for {selectedDate}. Use the button above to add a fresh task.
                  </td>
                </tr>
              ) : (
                tasksForSelectedDate.map((task) => (
                  <tr key={task.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-200">
                      {task.startTime}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-300">
                      {task.durationMins} Mins
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-100">
                      {task.title}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-slate-800 border border-slate-700 text-slate-300">
                        {task.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        task.priority === 'High' 
                          ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                          : task.priority === 'Medium'
                          ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                          : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      }`}>
                        🤖 {task.priority}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

function getQuickDates() {
  const dates = [];
  const today = new Date();
  for (let i = 0; i <= 5; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const iso = d.toISOString().split('T')[0];
    let label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short' });
    dates.push({
      iso,
      label,
      formatted: d.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' })
    });
  }
  return dates;
}
