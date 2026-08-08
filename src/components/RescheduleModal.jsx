import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Bot, 
  Check, 
  XCircle, 
  Edit, 
  Clock, 
  HelpCircle,
  ArrowRight,
  RefreshCw
} from 'lucide-react';

export default function RescheduleModal({ 
  isOpen, 
  onClose, 
  tasks, 
  targetDate,
  onAcceptPlan, 
  onManualCreate 
}) {
  const [step, setStep] = useState('input'); // 'input' | 'plan'
  const [reason, setReason] = useState('I am going out for 2 hours');
  const [proposedPlan, setProposedPlan] = useState([]);

  if (!isOpen) return null;

  const targetTasks = tasks.filter(t => t.date === targetDate);

  // Generate AI Reschedule Plan based on reason
  const handleGeneratePlan = (e) => {
    e.preventDefault();
    if (!reason.trim()) return;

    // Simulate AI plan generation: Shift start times by 2 hours or optimize slots
    let startHour = 11; // Shift starting slot
    let startMin = 0;

    const generated = targetTasks.map((t, idx) => {
      const hStr = String(startHour).padStart(2, '0');
      const mStr = String(startMin).padStart(2, '0');
      const proposedTime = `${hStr}:${mStr}`;

      startMin += t.durationMins + 15;
      while (startMin >= 60) {
        startMin -= 60;
        startHour += 1;
      }

      return {
        ...t,
        originalTime: t.startTime,
        proposedTime: proposedTime
      };
    });

    setProposedPlan(generated);
    setStep('plan');
  };

  const handleResetModal = () => {
    setStep('input');
    setReason('I am going out for 2 hours');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Bot className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                AI Smart Rescheduling Hub
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300">
                  {targetDate}
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                {step === 'input' ? 'State your reason for rescheduling' : 'Review AI proposed schedule matrix'}
              </p>
            </div>
          </div>
          <button 
            onClick={handleResetModal}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEP 1: ASK WHY ARE YOU RESCHEDULING */}
        {step === 'input' && (
          <form onSubmit={handleGeneratePlan} className="p-6 space-y-5">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-200">
                Why are you rescheduling today's tasks? *
              </label>
              <p className="text-xs text-slate-400">
                State your reason (e.g., <span className="text-amber-300">"I am going out for 2 hours"</span>, <span className="text-indigo-300">"Doctor appointment"</span>). AI will re-allocate remaining task blocks cleanly.
              </p>
              
              <input
                type="text"
                required
                placeholder="e.g. I am going out for 2 hours..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-amber-500 transition-all font-medium"
              />
            </div>

            {/* Quick Reason Suggestions */}
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-slate-400">Quick Reason Shortcuts:</span>
              <div className="flex flex-wrap gap-2">
                {[
                  'I am going out for 2 hours',
                  'Doctor appointment',
                  'Urgent work call arrived',
                  'Feeling tired / Need rest break'
                ].map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setReason(preset)}
                    className="text-[11px] px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/60 transition-colors"
                  >
                    "{preset}"
                  </button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <div className="pt-3 border-t border-slate-800 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:opacity-95 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/25 flex items-center gap-2 transition-all"
              >
                <Sparkles className="w-4 h-4 text-slate-950" />
                <span>Generate Reschedule Plan</span>
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: PROPOSED AI PLAN & 3 ACTION OPTIONS */}
        {step === 'plan' && (
          <div className="p-6 space-y-5">
            
            {/* Reason Context Banner */}
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 flex items-center justify-between">
              <div>
                <span className="font-bold block text-slate-200">Reschedule Reason:</span>
                "{reason}"
              </div>
              <button
                onClick={() => setStep('input')}
                className="text-[11px] font-bold underline underline-offset-2 hover:text-white"
              >
                Change Reason
              </button>
            </div>

            {/* Proposed Schedule Comparison Table */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-200">AI Proposed Schedule Matrix</h4>
              <div className="max-h-56 overflow-y-auto border border-slate-800 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-800 text-slate-400 text-[10px] uppercase tracking-wider font-bold">
                    <tr>
                      <th className="py-2.5 px-3">Task Title</th>
                      <th className="py-2.5 px-3">Current Time</th>
                      <th className="py-2.5 px-3 text-emerald-400">Proposed New Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 bg-slate-950/60">
                    {proposedPlan.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-900">
                        <td className="py-2.5 px-3 font-semibold text-white">{p.title}</td>
                        <td className="py-2.5 px-3 font-mono line-through text-slate-500">{p.originalTime}</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-emerald-400">{p.proposedTime}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3 EXPLICIT ACTION OPTIONS */}
            <div className="pt-4 border-t border-slate-800 space-y-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Choose Action Option:
              </span>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                
                {/* OPTION 1: ACCEPT AI PLAN */}
                <button
                  type="button"
                  onClick={() => {
                    onAcceptPlan(proposedPlan);
                    handleResetModal();
                  }}
                  className="px-3.5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:opacity-95 text-white font-bold text-xs shadow-lg shadow-emerald-600/25 flex flex-col items-center justify-center gap-1 transition-all"
                >
                  <div className="flex items-center gap-1">
                    <Check className="w-4 h-4" />
                    <span>1. Accept AI Plan</span>
                  </div>
                  <span className="text-[9px] font-normal text-emerald-200">Apply new timeline</span>
                </button>

                {/* OPTION 2: DECLINE PLAN */}
                <button
                  type="button"
                  onClick={handleResetModal}
                  className="px-3.5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs border border-slate-700/80 flex flex-col items-center justify-center gap-1 transition-all"
                >
                  <div className="flex items-center gap-1">
                    <XCircle className="w-4 h-4 text-rose-400" />
                    <span>2. Decline Plan</span>
                  </div>
                  <span className="text-[9px] font-normal text-slate-400">Keep current schedule</span>
                </button>

                {/* OPTION 3: CREATE MYSELF */}
                <button
                  type="button"
                  onClick={() => {
                    onManualCreate();
                    handleResetModal();
                  }}
                  className="px-3.5 py-3 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 border border-indigo-500/30 text-indigo-300 hover:text-white font-bold text-xs flex flex-col items-center justify-center gap-1 transition-all"
                >
                  <div className="flex items-center gap-1">
                    <Edit className="w-4 h-4" />
                    <span>3. Create Myself</span>
                  </div>
                  <span className="text-[9px] font-normal text-indigo-200">Adjust times manually</span>
                </button>

              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
