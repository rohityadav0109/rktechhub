"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, LayoutTemplate, Briefcase, Zap, CheckCircle2 } from 'lucide-react';

export default function ClientDashboard() {
  const [formData, setFormData] = useState({
    industryType: 'shops', // shops or it
    businessNiche: '', 
    features: []
  });
  const [submitted, setSubmitted] = useState(false);

  const shopNiches = ['Wine', 'Clothing', 'Stationary', 'Food', 'Grocery', 'Pharmacy'];
  const itNiches = ['Hospitals', 'Banks', 'Bill Maker', 'SaaS Platform', 'Corporate Portal', 'FinTech'];

  const toggleFeature = (feat) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(feat) 
        ? prev.features.filter(f => f !== feat)
        : [...prev.features, feat]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.businessNiche) return alert("Select a business niche to proceed!");
    
    const requestPayload = {
      ...formData,
      id: Math.random().toString(36).substring(2, 9).toUpperCase(),
      date: new Date().toLocaleString(),
      status: 'pending review'
    };

    const existingReqs = JSON.parse(localStorage.getItem('admin_requests') || '[]');
    localStorage.setItem('admin_requests', JSON.stringify([...existingReqs, requestPayload]));
    
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-32 pb-16 flex items-center justify-center bg-zinc-950 relative overflow-hidden">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute w-[600px] h-[600px] bg-emerald-600/20 blur-[150px] rounded-full pointer-events-none" 
        />
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }} 
          animate={{ scale: 1, opacity: 1, y: 0 }} 
          className="relative z-10 text-center p-12 bg-zinc-900/80 backdrop-blur-3xl rounded-[3rem] border border-emerald-500/30 shadow-[0_20px_50px_rgba(16,185,129,0.2)] max-w-2xl mx-6"
        >
          <div className="w-24 h-24 mx-auto bg-emerald-500/10 rounded-full flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
            <CheckCircle2 size={48} className="text-emerald-400" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">Transmission Complete!</h2>
          <p className="text-zinc-400 mb-10 text-lg font-light leading-relaxed">
            The Antigravity engineering team has intercepted your blueprint parameters. We will review your <b>{formData.businessNiche}</b> requisition and initialize contact.
          </p>
          <button 
            onClick={() => { setSubmitted(false); setFormData({ industryType: 'shops', businessNiche: '', features: [] }); }} 
            className="px-10 py-4 rounded-full bg-emerald-600/10 text-emerald-400 border border-emerald-500/50 hover:bg-emerald-500 hover:text-white hover:shadow-[0_0_20px_rgba(16,185,129,0.5)] transition-all font-bold tracking-wide"
          >
            Configure Another Project
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-zinc-950 text-white relative">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tight">Project <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(96,165,250,0.5)]">Architect</span></h1>
          <p className="text-zinc-400 text-lg md:text-xl mb-12 font-light max-w-2xl">Establish the core framework and premium antigravity functional capabilities required for your next massive digital product.</p>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-12">
          {/* INDUSTRY SECTOR */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="p-8 md:p-12 rounded-[2.5rem] bg-zinc-900/60 backdrop-blur-xl border border-white/5 shadow-2xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 bg-blue-500/10 text-blue-400 rounded-2xl border border-blue-500/20"><Briefcase size={28} /></div>
              <h2 className="text-3xl font-bold tracking-tight">Macro Industry Sector</h2>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              <button type="button" onClick={() => setFormData({...formData, industryType: 'shops', businessNiche: ''})} className={`p-6 rounded-2xl font-bold text-lg md:text-xl transition-all duration-300 ${formData.industryType === 'shops' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_0_30px_rgba(37,99,235,0.4)] border border-blue-400/30' : 'bg-zinc-950/80 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'}`}>Retail, Shops & Goods</button>
              <button type="button" onClick={() => setFormData({...formData, industryType: 'it', businessNiche: ''})} className={`p-6 rounded-2xl font-bold text-lg md:text-xl transition-all duration-300 ${formData.industryType === 'it' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-[0_0_30px_rgba(168,85,247,0.4)] border border-purple-400/30' : 'bg-zinc-950/80 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'}`}>Corporate, IT & Enterprise</button>
            </div>

            <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-5">Select Specific Micro Niche</h3>
            <div className="flex flex-wrap gap-3">
              {(formData.industryType === 'shops' ? shopNiches : itNiches).map(niche => (
                <button type="button" key={niche} onClick={() => setFormData({...formData, businessNiche: niche})} className={`px-6 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 ${formData.businessNiche === niche ? (formData.industryType === 'shops' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.3)]' : 'bg-purple-500/20 text-purple-400 border border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.3)]') : 'bg-zinc-950/80 border border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'}`}>
                  {niche}
                </button>
              ))}
            </div>
          </motion.div>

          {/* CAPABILITIES */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="p-8 md:p-12 rounded-[2.5rem] bg-zinc-900/60 backdrop-blur-xl border border-white/5 shadow-2xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 bg-emerald-500/10 text-emerald-400 rounded-2xl border border-emerald-500/20"><Zap size={28} /></div>
              <h2 className="text-3xl font-bold tracking-tight">Premium Capabilities</h2>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {['E-Commerce / Shopping Cart', 'User Authentication Flow', 'Admin Control Panel', 'Payment Gateway (Stripe/PayPal)', 'Booking & Appointments Algorithm', 'Live Chat AI Assistant', 'Real-time Analytics Dashboard', 'SEO & Performance Guarantee', 'Multi-Language Globilization'].map(feat => {
                const isActive = formData.features.includes(feat);
                return (
                  <button type="button" key={feat} onClick={() => toggleFeature(feat)} className={`text-left p-6 rounded-2xl border transition-all duration-300 ${isActive ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.15)]' : 'bg-zinc-950/80 border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:bg-zinc-900 hover:text-zinc-200'}`}>
                    <div className="flex justify-between items-start">
                       <span className="font-semibold text-[15px] leading-snug pr-4">{feat}</span>
                       <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 transition-colors ${isActive ? 'bg-emerald-400 border-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.8)]' : 'border-zinc-700 bg-zinc-900'}`}></div>
                    </div>
                  </button>
                )
              })}
            </div>
          </motion.div>

          {/* SUBMIT */}
          <motion.button 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            type="submit" 
            className="w-full py-6 rounded-[2.5rem] bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 text-white font-black text-2xl shadow-[0_15px_40px_rgba(79,70,229,0.4)] hover:shadow-[0_20px_50px_rgba(79,70,229,0.6)] hover:scale-[1.02] transition-all flex items-center justify-center gap-4 group"
          >
            <LayoutTemplate size={28} /> Generate Core Blueprint <Send size={24} className="opacity-50 group-hover:translate-x-2 group-hover:opacity-100 transition-all font-light ml-2"/>
          </motion.button>
        </form>
      </div>
    </div>
  );
}
