import React, { useState } from 'react';
import { 
  History as HistoryIcon, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Check, 
  ArrowLeft,
  Filter
} from 'lucide-react';

export default function HistoryPage({ tasks }) {
  // Default selected past date (e.g. 5 days ago / Last Monday)
  const defaultPastDate = new Date(Date.now() - 5 * 86400000).toISOString().split('T')[0];
  const [selectedPastDate, setSelectedPastDate] = useState(defaultPastDate);

  const pastTasks = tasks.filter(t => t.date === selectedPastDate);
  const completedPastCount = pastTasks.filter(t => t.completed).length;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="border-b border-slate-800 pb-4">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          Historical Task Archive
          <HistoryIcon className="w-6 h-6 text-indigo-400" />
        </h1>
        <p className="text-xs text-slate-400">
          View past scheduled tasks and verify completion history for any previous date (e.g. Last Monday)
        </p>
      </div>

      {/* Date Selector & Past Presets */}
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-300 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-400" />
            Pick Past Date to Inspect:
          </span>
          <input
            type="date"
            max={new Date().toISOString().split('T')[0]}
            value={selectedPastDate}
            onChange={(e) => setSelectedPastDate(e.target.value)}
            className="px-3.5 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 text-xs font-mono focus:outline-none focus:border-indigo-500 cursor-pointer"
          />
        </div>

        {/* Preset Past Quick Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold text-slate-400 mr-1">Quick Timeline:</span>
          {getPastPresets().map((p) => (
            <button
              key={p.iso}
              onClick={() => setSelectedPastDate(p.iso)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                selectedPastDate === p.iso
                  ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/30'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/60'
              }`}
            >
              {p.label} ({p.formatted})
            </button>
          ))}
        </div>
      </div>

      {/* Historical Tasks Table */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <span>Task Execution Record ({selectedPastDate})</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                {completedPastCount}/{pastTasks.length} Completed
              </span>
            </h2>
            <p className="text-xs text-slate-400">Archived status verification</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-800/60 text-slate-400 uppercase tracking-wider text-[10px] font-bold border-b border-slate-700/60">
              <tr>
                <th className="py-3 px-4 rounded-l-xl">Status</th>
                <th className="py-3 px-4">Scheduled Time</th>
                <th className="py-3 px-4">Task Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">AI Priority</th>
                <th className="py-3 px-4 text-right rounded-r-xl">Outcome</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {pastTasks.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-400">
                    No task archives found for date {selectedPastDate}. Try selecting another past date above (e.g. Last Monday).
                  </td>
                </tr>
              ) : (
                pastTasks.map((task) => (
                  <tr key={task.id} className="hover:bg-slate-800/40 transition-colors">
                    {/* Status Badge */}
                    <td className="py-3.5 px-4">
                      {task.completed ? (
                        <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/40">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/40">
                          <XCircle className="w-4 h-4" />
                        </div>
                      )}
                    </td>

                    {/* Time */}
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-200">
                      {task.startTime} ({task.durationMins}m)
                    </td>

                    {/* Title */}
                    <td className="py-3.5 px-4 font-bold text-slate-100">
                      <div className={task.completed ? '' : 'text-slate-300'}>
                        {task.title}
                      </div>
                      {task.description && (
                        <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{task.description}</p>
                      )}
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-slate-800 border border-slate-700 text-slate-300">
                        {task.category}
                      </span>
                    </td>

                    {/* Priority */}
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

                    {/* Outcome Text */}
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                        task.completed 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}>
                        {task.completed ? 'Completed' : 'Missed / Pending'}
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

function getPastPresets() {
  const presets = [];
  const today = new Date();
  
  const offsets = [
    { label: 'Last Monday', offset: -5 },
    { label: 'Last Sunday', offset: -6 },
    { label: '3 Days Ago', offset: -3 },
    { label: '1 Week Ago', offset: -7 }
  ];

  offsets.forEach(o => {
    const d = new Date(today);
    d.setDate(today.getDate() + o.offset);
    presets.push({
      label: o.label,
      iso: d.toISOString().split('T')[0],
      formatted: d.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' })
    });
  });

  return presets;
}
