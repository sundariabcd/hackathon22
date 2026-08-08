import React, { useState } from 'react';
import { 
  Edit3, 
  Trash2, 
  RefreshCw, 
  Calendar, 
  Check, 
  Plus,
  Sparkles
} from 'lucide-react';
import RescheduleModal from '../components/RescheduleModal';

export default function TaskEditPage({ 
  tasks, 
  onEditTask, 
  onDeleteTask, 
  onToggleTask, 
  onAcceptAiPlan,
  onAddTask
}) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [isRescheduleModalOpen, setIsRescheduleModalOpen] = useState(false);

  const tasksForSelectedDate = tasks.filter(t => t.date === selectedDate);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            Task Edit & Full CRUD Manager
            <Edit3 className="w-5 h-5 text-indigo-400" />
          </h1>
          <p className="text-xs text-slate-400">
            Edit task specifications, remove tasks, or trigger AI interactive rescheduling
          </p>
        </div>

        {/* RESCHEDULE FRESHLY BUTTON */}
        <button
          onClick={() => setIsRescheduleModalOpen(true)}
          disabled={tasksForSelectedDate.length === 0}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg transition-all ${
            tasksForSelectedDate.length === 0
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
              : 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-slate-950 hover:opacity-95 shadow-amber-500/25 hover:scale-[1.02]'
          }`}
        >
          <RefreshCw className="w-4 h-4" />
          <span>Reschedule Freshly</span>
        </button>
      </div>

      {/* Date Filter Bar */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
        <span className="text-xs font-bold text-slate-300 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-indigo-400" />
          Managing Tasks for Date:
        </span>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="px-3.5 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 text-xs font-mono focus:outline-none focus:border-indigo-500 cursor-pointer"
        />
      </div>

      {/* Full CRUD Table */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-base font-bold text-slate-100">
            Task Specifications ({tasksForSelectedDate.length} items)
          </h2>

          <button
            onClick={() => onAddTask(selectedDate)}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add New Task</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-800/60 text-slate-400 uppercase tracking-wider text-[10px] font-bold border-b border-slate-700/60">
              <tr>
                <th className="py-3 px-4 rounded-l-xl">Status</th>
                <th className="py-3 px-4">Start Time</th>
                <th className="py-3 px-4">Task Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">AI Priority</th>
                <th className="py-3 px-4 text-right rounded-r-xl">CRUD Operations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {tasksForSelectedDate.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-400">
                    No tasks for date {selectedDate}. Click "Add New Task" or pick another date.
                  </td>
                </tr>
              ) : (
                tasksForSelectedDate.map((task) => (
                  <tr key={task.id} className="hover:bg-slate-800/40 transition-colors">
                    {/* Status checkbox */}
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => onToggleTask(task.id)}
                        className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-all ${
                          task.completed 
                            ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                            : 'border-slate-600 hover:border-indigo-400 bg-slate-800'
                        }`}
                      >
                        {task.completed && <Check className="w-4 h-4 stroke-[3]" />}
                      </button>
                    </td>

                    {/* Start Time */}
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-200">
                      {task.startTime} ({task.durationMins}m)
                    </td>

                    {/* Title */}
                    <td className="py-3.5 px-4 font-bold text-slate-100">
                      {task.title}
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

                    {/* CRUD Actions: Edit & Remove */}
                    <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-2">
                      <button
                        onClick={() => onEditTask(task)}
                        className="px-3 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 transition-all text-xs font-semibold"
                      >
                        <Edit3 className="w-3.5 h-3.5 inline mr-1" />
                        Edit Task
                      </button>

                      <button
                        onClick={() => onDeleteTask(task.id)}
                        className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 transition-all text-xs font-semibold"
                      >
                        <Trash2 className="w-3.5 h-3.5 inline mr-1" />
                        Remove Task
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI RESCHEDULE INTERACTIVE REASON & 3 OPTIONS MODAL */}
      <RescheduleModal
        isOpen={isRescheduleModalOpen}
        onClose={() => setIsRescheduleModalOpen(false)}
        tasks={tasks}
        targetDate={selectedDate}
        onAcceptPlan={(proposedPlan) => {
          onAcceptAiPlan(proposedPlan);
        }}
        onManualCreate={() => {
          onAddTask(selectedDate);
        }}
      />

    </div>
  );
}
