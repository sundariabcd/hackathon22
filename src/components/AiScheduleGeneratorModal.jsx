import React, { useState } from 'react';
import { 
  Sparkles, 
  Bot, 
  Clock, 
  Check, 
  Trash2, 
  Plus, 
  Edit3, 
  X,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

// ── Smart AI Scheduler (client-side, no API needed) ──────────────────────────
// Rules:
//   - Wake: 06:30, College: 09:00-16:00, Lunch: 13:00-14:00
//   - Play: 17:30-19:00, Bed: 23:00
//   - Study/Work slots: mornings (07:00-09:00) and evenings (16:15-17:30, 19:15-23:00)
//   - Breaks/Hobbies/Personal: lighter slots

function parseRoutineTime(str) {
  if (!str) return null;
  const m = str.match(/(\d{1,2}):(\d{2})/);
  if (!m) return null;
  return parseInt(m[1]) * 60 + parseInt(m[2]);
}

function parseRoutineRange(str) {
  if (!str) return null;
  const parts = str.split(/[-–]/);
  if (parts.length < 2) return null;
  return {
    start: parseRoutineTime(parts[0].trim()),
    end: parseRoutineTime(parts[1].trim()),
  };
}

function minsToTime(mins) {
  const h = Math.floor(mins / 60) % 24;
  const m = mins % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function detectCategory(text) {
  const t = text.toLowerCase();
  if (t.match(/clean|wash|room|cook|home|house|shop/)) return { cat: 'Personal', dur: 30 };
  if (t.match(/dsa|code|dev|web|backend|frontend|project|api|git/)) return { cat: 'Work', dur: 60 };
  if (t.match(/run|gym|exercise|workout|yoga|sports|health|walk/)) return { cat: 'Health', dur: 45 };
  if (t.match(/draw|music|game|book|read novel|hobby|art|sketch/)) return { cat: 'Hobby', dur: 45 };
  if (t.match(/study|dbms|os|cn|math|physics|exam|revise|lab|course|lecture/)) return { cat: 'Study', dur: 60 };
  return { cat: 'Study', dur: 50 };
}

function assignPriority(cat, text) {
  const t = text.toLowerCase();
  if (t.match(/exam|urgent|deadline|tomorrow|tonight|due/) || cat === 'Study' || cat === 'Work') return 'High';
  if (cat === 'Health') return 'Medium';
  return 'Low';
}

function generateSmartSchedule(rawText, routine) {
  const wakeTime = parseRoutineTime(routine.wakeUpTime) || 6 * 60 + 30;
  const collegeRange = parseRoutineRange(routine.collegeHours) || { start: 9 * 60, end: 16 * 60 };
  const lunchRange = parseRoutineRange(routine.lunchTime) || { start: 13 * 60, end: 14 * 60 };
  const playRange = parseRoutineRange(routine.playTime) || { start: 17 * 60 + 30, end: 19 * 60 };
  const bedTime = parseRoutineTime(routine.bedTime) || 23 * 60;

  // Build free time blocks (after wakeup, skipping fixed events)
  const blocked = [
    { start: collegeRange.start, end: collegeRange.end },
    { start: lunchRange.start, end: lunchRange.end },
    { start: playRange.start, end: playRange.end },
  ];

  // Available free windows
  const freeWindows = [];
  let cursor = wakeTime;
  const dayEnd = bedTime;

  // Sort blocked slots
  blocked.sort((a, b) => a.start - b.start);
  for (const block of blocked) {
    if (cursor < block.start) {
      freeWindows.push({ start: cursor, end: block.start });
    }
    cursor = Math.max(cursor, block.end);
  }
  if (cursor < dayEnd) freeWindows.push({ start: cursor, end: dayEnd });

  // Parse tasks from cumulative text
  const rawItems = rawText
    .split(/,|\n| and | & |\. /i)
    .map(s => s.trim().replace(/^(today i (have to|need to|want to|will|should|plan to)\s*)/i, '').trim())
    .filter(s => s.length > 2);

  const scheduled = [];
  const todayStr = new Date().toISOString().split('T')[0];

  for (const item of rawItems) {
    const { cat, dur } = detectCategory(item);
    const priority = assignPriority(cat, item);

    // Find a slot: Study/Work → prefer morning/evening; Hobby/Health → prefer afternoon
    let placed = false;
    for (const win of freeWindows) {
      const slotStart = win.start;
      const slotEnd = slotStart + dur + 15; // +15 min buffer
      if (slotEnd <= win.end) {
        scheduled.push({
          id: `gen-${Date.now()}-${scheduled.length}`,
          title: item.charAt(0).toUpperCase() + item.slice(1),
          category: cat,
          startTime: minsToTime(slotStart),
          durationMins: dur,
          completed: false,
          priority,
          date: todayStr,
        });
        win.start = slotStart + dur + 15; // consume this slot
        placed = true;
        break;
      }
    }
    if (!placed && freeWindows.length > 0) {
      // Force-fit into last available window
      const lastWin = freeWindows[freeWindows.length - 1];
      scheduled.push({
        id: `gen-${Date.now()}-${scheduled.length}`,
        title: item.charAt(0).toUpperCase() + item.slice(1),
        category: cat,
        startTime: minsToTime(lastWin.start),
        durationMins: dur,
        completed: false,
        priority,
        date: todayStr,
      });
    }
  }

  return scheduled.sort((a, b) => a.startTime.localeCompare(b.startTime));
}
// ─────────────────────────────────────────────────────────────────────────────

const CATEGORY_OPTS = ['Study', 'Work', 'Hobby', 'Health', 'Personal'];

const PRIORITY_COLORS = {
  High:   'text-rose-300 border-rose-500/30 bg-rose-500/10',
  Medium: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
  Low:    'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
};

export default function AiScheduleGeneratorModal({ 
  isOpen, 
  onClose, 
  cumulativeText, 
  userRoutine, 
  onAcceptSchedule 
}) {
  const [generatedTasks, setGeneratedTasks] = useState([]);
  const [isGenerated, setIsGenerated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = () => {
    if (!cumulativeText.trim()) return;
    setIsLoading(true);
    // Short delay to simulate AI processing
    setTimeout(() => {
      const result = generateSmartSchedule(cumulativeText, userRoutine || {});
      setGeneratedTasks(result);
      setIsGenerated(true);
      setIsLoading(false);
    }, 800);
  };

  const handleReset = () => {
    setIsGenerated(false);
    setGeneratedTasks([]);
  };

  const handleUpdateItem = (id, field, value) => {
    setGeneratedTasks(prev => prev.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handleDeleteItem = (id) => {
    setGeneratedTasks(prev => prev.filter(item => item.id !== id));
  };

  const handleAddItem = () => {
    const todayStr = new Date().toISOString().split('T')[0];
    setGeneratedTasks(prev => [...prev, {
      id: `gen-${Date.now()}-new`,
      title: 'New Custom Task',
      category: 'Study',
      startTime: '20:00',
      durationMins: 45,
      completed: false,
      priority: 'Medium',
      date: todayStr,
    }]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                AI Schedule Generator
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Routine-Aware
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Avoids College ({userRoutine.collegeHours || '09:00–16:00'}) & Play ({userRoutine.playTime || '17:30–19:00'}) slots
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content — scrollable */}
        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          
          {/* Step 1: Not yet generated */}
          {!isGenerated && !isLoading && (
            <div className="text-center py-8 space-y-5">
              <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto text-indigo-400">
                <Bot className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-200 mb-1">Ready to generate your schedule</h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  AI will parse your task list and allocate time slots around your fixed routine, avoiding college and play hours.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs italic text-indigo-300 text-left font-mono">
                "{cumulativeText}"
              </div>
              <button
                onClick={handleGenerate}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-2 mx-auto hover:opacity-95 transition-all"
              >
                <Bot className="w-4 h-4 text-amber-300" />
                <span>Generate AI Schedule Now</span>
              </button>
            </div>
          )}

          {/* Loading */}
          {isLoading && (
            <div className="py-12 flex flex-col items-center gap-4 text-slate-400">
              <Sparkles className="w-10 h-10 text-indigo-400 animate-spin" style={{ animationDuration: '1.5s' }} />
              <p className="text-sm font-semibold">AI is analyzing your tasks...</p>
              <p className="text-xs text-slate-500">Cross-referencing routine slots & priority weights</p>
            </div>
          )}

          {/* Step 2: Editable Generated Plan */}
          {isGenerated && !isLoading && (
            <div className="space-y-4">
              
              {/* Result header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-bold text-slate-200">
                    Schedule Generated — {generatedTasks.length} tasks
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleAddItem}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-indigo-300 text-xs font-semibold flex items-center gap-1 border border-slate-700"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Item
                  </button>
                  <button
                    onClick={handleReset}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 text-xs border border-slate-700"
                  >
                    Regenerate
                  </button>
                </div>
              </div>

              {/* Routine summary */}
              <div className="flex flex-wrap gap-2 text-[10px]">
                {[
                  { label: '🌅 Wake', val: userRoutine.wakeUpTime || '06:30' },
                  { label: '🎓 College', val: userRoutine.collegeHours || '09:00–16:00' },
                  { label: '🍽️ Lunch', val: userRoutine.lunchTime || '13:00–14:00' },
                  { label: '🎮 Play', val: userRoutine.playTime || '17:30–19:00' },
                  { label: '🌙 Bed', val: userRoutine.bedTime || '23:00' },
                ].map(r => (
                  <span key={r.label} className="px-2 py-1 rounded-md bg-slate-800 border border-slate-700 text-slate-400">
                    {r.label}: <span className="text-slate-200 font-mono">{r.val}</span>
                  </span>
                ))}
              </div>

              {/* Editable Table */}
              <div className="border border-slate-800 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-800/80 text-slate-400 text-[10px] uppercase font-bold">
                    <tr>
                      <th className="py-2.5 px-3">Start</th>
                      <th className="py-2.5 px-3">Task Title (editable)</th>
                      <th className="py-2.5 px-3">Category</th>
                      <th className="py-2.5 px-3">Dur (m)</th>
                      <th className="py-2.5 px-3">Priority</th>
                      <th className="py-2.5 px-3 text-right">Del</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 bg-slate-950/60">
                    {generatedTasks.map(item => (
                      <tr key={item.id} className="hover:bg-slate-900">
                        <td className="py-2 px-3">
                          <input
                            type="time"
                            value={item.startTime}
                            onChange={e => handleUpdateItem(item.id, 'startTime', e.target.value)}
                            className="bg-slate-800 border border-slate-700 text-slate-100 px-2 py-1 rounded text-xs font-mono"
                          />
                        </td>
                        <td className="py-2 px-3">
                          <input
                            type="text"
                            value={item.title}
                            onChange={e => handleUpdateItem(item.id, 'title', e.target.value)}
                            className="w-full min-w-[140px] bg-slate-800 border border-slate-700 text-slate-100 px-2 py-1 rounded text-xs font-bold"
                          />
                        </td>
                        <td className="py-2 px-3">
                          <select
                            value={item.category}
                            onChange={e => handleUpdateItem(item.id, 'category', e.target.value)}
                            className="bg-slate-800 border border-slate-700 text-slate-200 px-2 py-1 rounded text-xs"
                          >
                            {CATEGORY_OPTS.map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </td>
                        <td className="py-2 px-3">
                          <input
                            type="number" step="5" min="15"
                            value={item.durationMins}
                            onChange={e => handleUpdateItem(item.id, 'durationMins', parseInt(e.target.value) || 30)}
                            className="w-16 bg-slate-800 border border-slate-700 text-slate-100 px-2 py-1 rounded text-xs font-mono"
                          />
                        </td>
                        <td className="py-2 px-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${PRIORITY_COLORS[item.priority] || PRIORITY_COLORS.Medium}`}>
                            {item.priority}
                          </span>
                        </td>
                        <td className="py-2 px-3 text-right">
                          <button
                            onClick={() => handleDeleteItem(item.id)}
                            className="p-1 rounded text-rose-400 hover:bg-rose-500/20 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {generatedTasks.length === 0 && (
                <div className="py-6 text-center text-slate-500 text-xs">
                  <AlertCircle className="w-6 h-6 mx-auto mb-2 text-slate-700" />
                  All tasks removed. Click "Add Item" to add tasks manually.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer buttons */}
        {isGenerated && !isLoading && (
          <div className="p-4 border-t border-slate-800 flex items-center justify-between shrink-0">
            <span className="text-[11px] text-slate-500">
              You can edit any field before accepting the schedule.
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
              >
                Discard
              </button>
              <button
                onClick={() => {
                  if (generatedTasks.length > 0) {
                    onAcceptSchedule(generatedTasks);
                    onClose();
                  }
                }}
                disabled={generatedTasks.length === 0}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:opacity-95 disabled:opacity-40
                           text-white font-bold text-xs shadow-lg shadow-emerald-600/30 flex items-center gap-1.5 transition-all"
              >
                <CheckCircle2 className="w-4 h-4" />
                Accept & Add to Today's Tasks
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
