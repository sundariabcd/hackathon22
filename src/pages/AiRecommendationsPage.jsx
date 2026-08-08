import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  BarChart3, 
  PieChart, 
  Brain,
  Zap,
  User
} from 'lucide-react';

// Smart AI response engine — fully offline, no external API needed
function getAiResponse(query) {
  const q = query.toLowerCase();

  if (q.includes('dbms') || q.includes('database')) {
    return `📚 DBMS Strategy: Break revision into 3 focus blocks:\n\n1) B+ Trees & Indexing (45 mins)\n2) Query Optimization & Joins (30 mins)\n3) Normalization Mock Questions (35 mins)\n\n⏰ Best window: 09:00–11:30 AM (your peak focus period). Keep rest slots free after 11:30 AM to avoid cognitive fatigue.`;
  }
  if (q.includes('dsa') || q.includes('algorithm') || q.includes('code') || q.includes('coding')) {
    return `💻 DSA Strategy: Tackle problems in difficulty order:\n\n1) Warm-up (Easy) — 20 mins\n2) Core problem solving (Medium) — 50 mins\n3) Reflect & note patterns — 15 mins\n\nUse the Pomodoro method: 50 min focus + 10 min break. Your completion rate peaks on Wednesday.`;
  }
  if (q.includes('break') || q.includes('rest') || q.includes('tired') || q.includes('fatigue')) {
    return `🧘 Recovery Plan: You perform best with 50-minute focus blocks followed by 10–15 minute non-screen breaks.\n\nSuggested break activities:\n• Creative drawing (15 min)\n• Short walk or stretching (10 min)\n• Casual reading (15 min)\n\nAvoid phone scrolling — it increases mental fatigue by 30%.`;
  }
  if (q.includes('priority') || q.includes('urgent') || q.includes('important')) {
    return `🎯 Priority Framework:\nHigh: Exams, deadlines due today/tomorrow\nMedium: Regular study, project work\nLow: Hobby, personal tasks\n\nFor high-priority tasks, schedule them during your peak window (09:00–11:30 AM). Never skip High priority items — they compound deadline risk.`;
  }
  if (q.includes('schedule') || q.includes('plan') || q.includes('today')) {
    return `📅 Smart Schedule Plan:\n\n• 06:30 — Wake up & morning routine\n• 09:00–11:30 — Deep work (DBMS/DSA)\n• 13:00–14:00 — Lunch break\n• 16:00–17:30 — Study continuation / project\n• 17:30–19:00 — Play / recreation\n• 20:00–21:30 — Review & revision\n• 23:00 — Wind down\n\nThis schedule is aligned with your profile routine.`;
  }
  if (q.includes('focus') || q.includes('concentrate') || q.includes('distract')) {
    return `🧠 Focus Enhancement Tips:\n\n1) Use a physical notebook to capture distracting thoughts — don't act on them immediately\n2) Put phone in "Do Not Disturb" mode during focus blocks\n3) Your best focus window is 09:00–11:30 AM — protect it\n4) Use binaural beats or lo-fi music for deep work sessions\n5) Hydrate every 45 minutes — dehydration reduces focus by 20%`;
  }
  if (q.includes('exam') || q.includes('test') || q.includes('revision')) {
    return `📝 Exam Preparation Strategy:\n\n1) Create a topic checklist 3 days before\n2) Practice past papers in timed conditions\n3) Use spaced repetition for memorization\n4) Sleep 7–8 hours minimum before exam day\n\nYour highest completion rate is on Wednesday — schedule your hardest revision sessions then.`;
  }
  return `🤖 AI Recommendation for "${query}":\n\nI suggest allocating a 50-minute deep work block during your peak energy window (09:00–11:30 AM).\n\nFor best results:\n• Break the task into smaller sub-goals\n• Use a timer (Pomodoro method)\n• Schedule a 10-minute break after completion\n• Log your progress for AI learning`;
}

const AI_PROMPTS = [
  'How can I improve my DBMS study focus?',
  'Recommend an optimal afternoon break schedule.',
  'How to handle 3 high-priority tasks before deadline?',
  'Suggest a 2-hour deep work strategy for coding.',
];

export default function AiRecommendationsPage({ tasks }) {
  const [userPrompt, setUserPrompt] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Hello! I'm your TaskPulse AI Assistant 🤖\n\nBased on your current task history and profile routine, I'm ready to help optimize your schedule. Ask me anything about study strategies, focus techniques, or schedule planning!",
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Compute stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const completionPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const categoryCounts = tasks.reduce((acc, task) => {
    acc[task.category] = (acc[task.category] || 0) + 1;
    return acc;
  }, {});

  const CAT_COLORS = {
    Study: 'bg-indigo-500',
    Work: 'bg-purple-500',
    Hobby: 'bg-amber-500',
    Health: 'bg-emerald-500',
    Personal: 'bg-slate-500',
  };

  const handleSendPrompt = (textOverride) => {
    const query = textOverride || userPrompt;
    if (!query.trim()) return;

    setMessages(prev => [...prev, { sender: 'user', text: query }]);
    setUserPrompt('');
    setIsTyping(true);

    // Simulate AI processing delay
    setTimeout(() => {
      const aiReply = getAiResponse(query);
      setMessages(prev => [...prev, { sender: 'ai', text: aiReply }]);
      setIsTyping(false);
    }, 900 + Math.random() * 600);
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-4">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          AI Recommendations & Performance Analytics
          <Bot className="w-6 h-6 text-indigo-400 animate-bounce" />
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Get personalized AI study strategies and view your real-time productivity analytics
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* ── LEFT: Analytics ── */}
        <div className="space-y-4">

          {/* Completion Radial */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-indigo-400" />
                Task Completion Velocity
              </h3>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                {completionPct}% Done
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 py-4">
              {/* SVG Radial */}
              <div className="relative w-36 h-36 shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#1e293b" strokeWidth="10" />
                  <circle
                    cx="50" cy="50" r="40" fill="transparent"
                    stroke="url(#grad)" strokeWidth="10"
                    strokeDasharray={2 * Math.PI * 40}
                    strokeDashoffset={2 * Math.PI * 40 * (1 - completionPct / 100)}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 1s ease' }}
                  />
                  <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-extrabold text-white font-mono">{completionPct}%</span>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Complete</span>
                </div>
              </div>

              {/* Stats */}
              <div className="space-y-2 text-xs w-full">
                {[
                  { label: 'Total Tasks', value: totalTasks, color: 'text-white' },
                  { label: 'Completed', value: completedTasks, color: 'text-emerald-400' },
                  { label: 'Pending', value: totalTasks - completedTasks, color: 'text-amber-400' },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50">
                    <span className="text-slate-400">{item.label}</span>
                    <span className={`font-mono font-bold ${item.color}`}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <PieChart className="w-4 h-4 text-purple-400" />
              Category Workload Distribution
            </h3>
            <div className="space-y-3">
              {Object.keys(categoryCounts).length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-4">No tasks recorded yet.</p>
              ) : (
                Object.entries(categoryCounts).map(([cat, count]) => {
                  const pct = Math.round((count / totalTasks) * 100);
                  return (
                    <div key={cat} className="space-y-1 text-xs">
                      <div className="flex justify-between text-slate-300">
                        <span className="font-medium">{cat}</span>
                        <span className="font-mono text-slate-400">{count} tasks ({pct}%)</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${CAT_COLORS[cat] || 'bg-slate-500'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

        </div>

        {/* ── RIGHT: AI Chat ── */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col shadow-xl h-[600px]">
          
          {/* Chat header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <Brain className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-100">AI Productivity Assistant</h3>
                <p className="text-[10px] text-slate-400">Personalized advice for schedule & focus</p>
              </div>
            </div>
            <span className="flex items-center gap-1.5 text-[10px] font-bold px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              Online
            </span>
          </div>

          {/* Quick prompts */}
          <div className="mb-3 space-y-1.5">
            <span className="text-[10px] uppercase font-bold text-slate-500">Suggested questions:</span>
            <div className="flex flex-wrap gap-1.5">
              {AI_PROMPTS.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendPrompt(p)}
                  className="text-[10px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300
                             border border-slate-700/60 hover:border-indigo-500/50 transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Chat messages */}
          <div className="flex-1 overflow-y-auto space-y-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 mb-4">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {m.sender === 'ai' && (
                  <div className="w-7 h-7 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
                    <Zap className="w-3.5 h-3.5" />
                  </div>
                )}
                <div className={`max-w-[85%] p-3 rounded-2xl text-xs whitespace-pre-wrap leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-none'
                    : 'bg-slate-800 text-slate-200 border border-slate-700/50 rounded-bl-none'
                }`}>
                  {m.text}
                </div>
                {m.sender === 'user' && (
                  <div className="w-7 h-7 rounded-lg bg-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5 text-slate-300" />
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-indigo-400 italic font-mono">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                <span>AI analyzing your task matrix...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={e => { e.preventDefault(); handleSendPrompt(); }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask AI for study advice, schedule help..."
              value={userPrompt}
              onChange={e => setUserPrompt(e.target.value)}
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 text-xs
                         focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
            />
            <button
              type="submit"
              disabled={!userPrompt.trim()}
              className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white shadow-md shadow-indigo-600/25 transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
