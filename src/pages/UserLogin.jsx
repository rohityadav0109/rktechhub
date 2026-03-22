import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserCircle2, Mail, Lock, Loader2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function UserLogin() {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [status, setStatus] = useState('idle');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => navigate('/client-dashboard'), 800);
    }, 2000);
  };

  return (
    <div className="min-h-screen pt-32 pb-16 flex items-center justify-center bg-zinc-950 relative overflow-hidden">
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 15, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 blur-[150px] rounded-full pointer-events-none"
      />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-10 bg-zinc-900/60 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-2xl relative z-10"
      >
        <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.4)] mb-8">
          <UserCircle2 size={32} className="text-white" />
        </div>
        
        <h2 className="text-3xl font-black text-center text-white mb-2 tracking-tight">Client Portal</h2>
        <p className="text-zinc-400 text-center mb-10 font-light">Access your project dashboard</p>
        
        <form onSubmit={handleLogin} className="space-y-5">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Mail size={18} className="text-zinc-500" />
            </div>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="client@space.com" 
              className="w-full bg-zinc-950/80 border border-zinc-800 rounded-2xl pl-12 pr-4 py-4 text-zinc-100 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-light" 
            />
          </div>
          
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Lock size={18} className="text-zinc-500" />
            </div>
            <input 
              type="password"
              required 
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="••••••••" 
              className="w-full bg-zinc-950/80 border border-zinc-800 rounded-2xl pl-12 pr-4 py-4 text-zinc-100 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono" 
            />
          </div>

          <div className="flex justify-end mb-2">
            <a href="#" className="text-xs text-blue-400 hover:text-blue-300 transition-colors">Forgot passcode?</a>
          </div>

          <button 
            type="submit"
            disabled={status === 'loading' || status === 'success'}
            className="w-full h-14 mt-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-2xl transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] flex items-center justify-center gap-2 disabled:opacity-70 disabled:scale-100 hover:scale-[1.02]"
          >
            {status === 'loading' ? (
              <Loader2 className="animate-spin flex-shrink-0" />
            ) : status === 'success' ? (
              <span>Authing...</span>
            ) : (
              <>Sign In <ArrowRight size={18} /></>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
