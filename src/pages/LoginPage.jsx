import React, { useState } from 'react';
import { Zap, Mail, Lock, ArrowRight, Quote, ShieldCheck } from 'lucide-react';

export default function LoginPage({ onLogin, onNavigateToSignup }) {
  const [email, setEmail] = useState('sundar@example.com');
  const [password, setPassword] = useState('password123');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ email, password });
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/30 via-slate-950 to-slate-950">
      
      <div className="w-full max-w-md space-y-6">
        
        {/* Logo & Header */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 via-violet-500 to-amber-400 p-0.5 mx-auto shadow-xl shadow-indigo-500/25">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Zap className="w-8 h-8 text-indigo-400 animate-pulse" />
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white">
              TaskPulse<span className="text-indigo-400">.AI</span>
            </h1>
            <p className="text-xs text-slate-400 mt-1">Smart AI Task & Productivity Engine</p>
          </div>
        </div>

        {/* Inspirational Quote Box */}
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 text-center relative overflow-hidden backdrop-blur-md">
          <Quote className="w-8 h-8 text-indigo-500/10 absolute -top-1 -left-1" />
          <p className="text-xs text-indigo-200 italic relative z-10">
            "Your time is limited. Focus on what moves the needle, let AI optimize your schedule."
          </p>
        </div>

        {/* Login Form Box */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-2xl backdrop-blur-xl space-y-5">
          <div className="border-b border-slate-800 pb-3">
            <h2 className="text-base font-bold text-slate-100">Welcome Back</h2>
            <p className="text-xs text-slate-400">Sign in to access your intelligent dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800/90 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-indigo-500 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800/90 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-indigo-500 transition-all"
                />
              </div>
            </div>

            {/* Submit Login Button */}
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700 hover:opacity-95 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all"
            >
              <span>Login to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Hyperlink to Sign Up */}
          <div className="pt-2 text-center border-t border-slate-800/80">
            <p className="text-xs text-slate-400">
              Don't have an account?{' '}
              <button
                onClick={onNavigateToSignup}
                className="text-indigo-400 font-bold hover:underline underline-offset-4 ml-1"
              >
                Sign Up Now
              </button>
            </p>
          </div>
        </div>

        {/* Footer Note */}
        <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Front-End Prototype • Ready for Backend & AI Integration</span>
        </div>

      </div>

    </div>
  );
}
