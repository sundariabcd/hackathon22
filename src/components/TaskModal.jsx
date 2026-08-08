import React, { useState, useEffect } from 'react';
import { X, PlusCircle, Edit, Calendar, Clock, Bot, Sparkles } from 'lucide-react';

export default function TaskModal({ isOpen, onClose, onSave, editingTask, initialDate }) {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Study',
    date: initialDate || new Date().toISOString().split('T')[0],
    startTime: '10:00',
    durationMins: 60,
    deadline: '',
    description: ''
  });

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title || '',
        category: editingTask.category || 'Study',
        date: editingTask.date || initialDate || new Date().toISOString().split('T')[0],
        startTime: editingTask.startTime || '10:00',
        durationMins: editingTask.durationMins || 60,
        deadline: editingTask.deadline || '',
        description: editingTask.description || ''
      });
    } else {
      setFormData({
        title: '',
        category: 'Study',
        date: initialDate || new Date().toISOString().split('T')[0],
        startTime: '10:00',
        durationMins: 60,
        deadline: '',
        description: ''
      });
    }
  }, [editingTask, initialDate, isOpen]);

  if (!isOpen) return null;

  // AI Priority Auto-Calculator Logic
  const calculateAiPriority = (title, category, deadline) => {
    const text = (title + ' ' + (deadline || '')).toLowerCase();
    if (text.includes('exam') || text.includes('urgent') || text.includes('dbms') || text.includes('deadline') || text.includes('tomorrow')) {
      return 'High';
    }
    if (category === 'Study' || category === 'Work') {
      return 'Medium';
    }
    return 'Low';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    
    // Automatically assign AI priority
    const aiAssignedPriority = calculateAiPriority(formData.title, formData.category, formData.deadline);

    onSave({
      ...formData,
      priority: aiAssignedPriority
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              {editingTask ? <Edit className="w-5 h-5" /> : <PlusCircle className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100">
                {editingTask ? 'Edit Task' : 'Add New Task'}
              </h3>
              <p className="text-xs text-slate-400">Configure task details & timing (AI assigns priority automatically)</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Task Title *</label>
            <input
              type="text"
              required
              placeholder="e.g., DBMS Indexing & Normalization Practice"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          {/* Category & AI Priority Note */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-indigo-500"
              >
                <option value="Study">📚 Study</option>
                <option value="Work">💻 Work</option>
                <option value="Hobby">🎨 Hobby / Break</option>
                <option value="Health">🏃 Health / Fitness</option>
                <option value="Personal">👤 Personal</option>
              </select>
            </div>

            {/* AI Auto Priority Notification */}
            <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center gap-2">
              <Bot className="w-4 h-4 text-indigo-400 shrink-0" />
              <div className="text-[11px] text-indigo-300 leading-tight">
                <span className="font-bold block">AI Auto-Priority</span>
                Assigned based on task context & deadline.
              </div>
            </div>
          </div>

          {/* Grid: Date & Start Time */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Schedule Date</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Start Time</label>
              <input
                type="time"
                required
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Grid: Duration & Deadline */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Duration (Minutes)</label>
              <input
                type="number"
                min="15"
                step="15"
                value={formData.durationMins}
                onChange={(e) => setFormData({ ...formData, durationMins: parseInt(e.target.value) || 30 })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Deadline Context (Optional)</label>
              <input
                type="text"
                placeholder="e.g. Tomorrow 9:00 AM"
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Description / Notes</label>
            <textarea
              rows="2"
              placeholder="Task details..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Action Footer */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:opacity-95 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>{editingTask ? 'Update Task' : 'Save Task'}</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
