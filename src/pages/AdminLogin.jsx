import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, KeyRound, Loader2, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const [key, setKey] = useState('');
  const [status, setStatus] = useState('idle');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!key) return;
    
    setStatus('loading');
    
    setTimeout(() => {
      if (key === 'admin123') {
        setStatus('success');
        setTimeout(() => navigate('/admin-dashboard'), 800);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-32 pb-16 flex items-center justify-center bg-zinc-950 relative overflow-hidden">
      <motion.div 
        animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/10 blur-[120px] rounded-full pointer-events-none"
      />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md p-10 bg-zinc-900/80 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-[0_0_50px_rgba(0,0,0,0.5)] relative z-10"
      >
        <div className="w-16 h-16 mx-auto bg-gradient-to-br from-rose-500 to-red-600 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(225,29,72,0.4)] mb-8">
          <Lock size={32} className="text-white" />
        </div>
        
        <h2 className="text-3xl font-black text-center text-white mb-2 tracking-tight">Admin Portal</h2>
        <p className="text-zinc-400 text-center mb-10 font-light">Secure gateway to the control nexus</p>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center object-none pointer-events-none">
              <KeyRound size={20} className="text-zinc-500" />
            </div>
            <input 
              type="password" 
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="Admin Key: admin123" 
              className="w-full bg-zinc-950/80 border border-zinc-800 rounded-2xl pl-12 pr-4 py-4 text-zinc-100 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all font-mono" 
            />
          </div>
          
          <AnimatePresence mode="wait">
            {status === 'error' && (
              <motion.p 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="text-red-400 text-sm text-center font-medium"
              >
                Invalid security key. Access denied.
              </motion.p>
            )}
          </AnimatePresence>

          <button 
            type="submit"
            disabled={status === 'loading' || status === 'success'}
            className="w-full h-14 bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-400 hover:to-red-500 text-white font-bold rounded-2xl transition-all shadow-[0_0_20px_rgba(225,29,72,0.3)] hover:shadow-[0_0_30px_rgba(225,29,72,0.5)] flex items-center justify-center disabled:opacity-70 disabled:scale-100 hover:scale-[1.02]"
          >
            {status === 'loading' ? (
              <Loader2 className="animate-spin flex-shrink-0" />
            ) : status === 'success' ? (
              <CheckCircle2 className="text-white flex-shrink-0" />
            ) : (
              "Initialize Override"
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
