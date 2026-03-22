"use client";
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal, Database, ServerCrash, Clock, ShieldCheck, 
  Plus, CheckCircle2, DollarSign, Edit, 
  FileText, X, Printer, TrendingUp, 
  Briefcase, Layers, Zap, MoreHorizontal, LayoutDashboard,
  Check, Trash2
} from 'lucide-react';

export default function AdminDashboard() {
  const [requests, setRequests] = useState([]);
  const [activeTab, setActiveTab] = useState('incoming'); // incoming, active, completed
  const [selectedReq, setSelectedReq] = useState(null); 
  const [showBill, setShowBill] = useState(false);
  const printRef = useRef();

  // Modal Edit States
  const [editPrice, setEditPrice] = useState('');
  const [editMessage, setEditMessage] = useState('');
  const [editNiche, setEditNiche] = useState('');
  const [editIndustry, setEditIndustry] = useState('');
  const [billItems, setBillItems] = useState([{ desc: '', price: '' }]);

  useEffect(() => {
    const fetchReqs = () => {
      const data = JSON.parse(localStorage.getItem('admin_requests') || '[]');
      setRequests(data.reverse()); 
    };
    
    fetchReqs();
    const interval = setInterval(fetchReqs, 5000); 
    return () => clearInterval(interval);
  }, []);

  const updateLocalStorage = (newData) => {
    localStorage.setItem('admin_requests', JSON.stringify(newData.slice().reverse()));
    setRequests(newData);
  };

  const handleCreateManual = () => {
    const newReq = {
      id: "MAN-" + Math.random().toString(36).substring(2, 7).toUpperCase(),
      businessNiche: "Custom Architecture Build",
      industryType: "Corporate",
      features: ["Custom UI Kit", "Premium Animations"],
      date: new Date().toLocaleString(),
      status: 'active',
      priceQuote: '2500',
      adminMessage: 'System override: Manually initiated project pipeline.'
    };
    const updatedReqs = [newReq, ...requests];
    setRequests(updatedReqs);
    setActiveTab('active');
  };

  const handleDeleteProject = (id) => {
    if (window.confirm("DELETE PROJECT: This will permanently purge this project record. Proceed?")) {
      const updatedReqs = requests.filter(r => r.id !== id);
      updateLocalStorage(updatedReqs);
      closeModal();
    }
  };

  const openModal = (req) => {
    setSelectedReq(req);
    setEditPrice(req.priceQuote || '');
    setEditMessage(req.adminMessage || '');
    setEditNiche(req.businessNiche || '');
    setEditIndustry(req.industryType || '');
    setBillItems(req.billItems || [{ desc: 'Base Project Setup', price: req.priceQuote || '0' }]);
    setShowBill(false);
  };

  const closeModal = () => {
    setSelectedReq(null);
  };

  const handleUpdate = () => {
    const updatedReqs = requests.map(r => {
      if (r.id === selectedReq.id) {
        return { 
          ...r, 
          priceQuote: editPrice, 
          adminMessage: editMessage, 
          businessNiche: editNiche,
          industryType: editIndustry,
          billItems 
        };
      }
      return r;
    });
    updateLocalStorage(updatedReqs);
    setSelectedReq({
      ...selectedReq, 
      priceQuote: editPrice, 
      adminMessage: editMessage, 
      businessNiche: editNiche,
      industryType: editIndustry,
      billItems
    });
  };

  const handleAcceptProject = () => {
    const updatedReqs = requests.map(r => {
      if (r.id === selectedReq.id) {
        return { ...r, status: 'active', priceQuote: editPrice, adminMessage: editMessage, billItems };
      }
      return r;
    });
    updateLocalStorage(updatedReqs);
    closeModal();
    setActiveTab('active');
  };

  const handlePrint = () => {
    window.print();
  };

  const addBillItem = () => setBillItems([...billItems, { desc: '', price: '' }]);
  const removeBillItem = (idx) => setBillItems(billItems.filter((_, i) => i !== idx));
  const updateBillItem = (idx, field, val) => {
    const newItems = [...billItems];
    newItems[idx][field] = val;
    setBillItems(newItems);
  };

  const totalBill = billItems.reduce((acc, item) => acc + (parseFloat(item.price) || 0), 0);

  const incomingReqs = requests.filter(r => r.status.includes('pending'));
  const activeReqs = requests.filter(r => r.status === 'active');
  const completedReqs = requests.filter(r => r.status === 'completed');

  const displayList = activeTab === 'incoming' ? incomingReqs : (activeTab === 'active' ? activeReqs : completedReqs);

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-rose-500/30">
      
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[150px] rounded-full"></div>
      </div>

      <div className="flex relative z-10 min-h-screen pt-20">
        
        {/* Sidebar */}
        <aside className="w-72 border-r border-white/5 bg-zinc-950/50 backdrop-blur-3xl hidden xl:flex flex-col p-8 sticky top-20 h-[calc(100vh-80px)]">
          <div className="mb-12">
            <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-6 px-4">Navigation</h2>
            <nav className="space-y-2">
              <SidebarLink icon={LayoutDashboard} label="Overview" active={activeTab === 'incoming'} onClick={() => setActiveTab('incoming')} count={incomingReqs.length} />
              <SidebarLink icon={Briefcase} label="Active Pipeline" active={activeTab === 'active'} onClick={() => setActiveTab('active')} count={activeReqs.length} />
              <SidebarLink icon={CheckCircle2} label="Completed" active={activeTab === 'completed'} onClick={() => setActiveTab('completed')} count={completedReqs.length} />
            </nav>
          </div>

          <div className="mt-auto">
            <div className="p-6 rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-white/10 shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
                  <TrendingUp size={20} />
                </div>
                <span className="font-bold text-sm">System Health</span>
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed mb-4">Core engine operating at 100% capacity. Zero gravity protocols active.</p>
              <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: "85%" }} className="h-full bg-blue-500"></motion.div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-grow p-8 md:p-12">
          
          <div className="max-w-6xl mx-auto">
            
            {/* Stats Header */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <StatCard label="Live Signals" val={incomingReqs.length} icon={Zap} color="text-yellow-400" bg="bg-yellow-400/10" />
              <StatCard label="Pipeline Active" val={activeReqs.length} icon={Briefcase} color="text-blue-400" bg="bg-blue-400/10" />
              <StatCard label="Success Index" val={completedReqs.length} icon={CheckCircle2} color="text-emerald-400" bg="bg-emerald-400/10" />
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
              <div>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">Command <span className="text-rose-500">Nexus</span></h1>
                <p className="text-zinc-500 font-light text-lg">Managing complex digital architectures with precision.</p>
              </div>
              <button 
                onClick={handleCreateManual}
                className="px-8 py-4 bg-white text-black font-black rounded-full hover:scale-105 transition-all shadow-2xl flex items-center gap-2 group"
              >
                <Plus size={20} className="group-hover:rotate-90 transition-transform" /> Initialize Project
              </button>
            </div>

            {/* Mobile Tab Nav */}
            <div className="xl:hidden flex gap-2 mb-8 bg-zinc-900/50 p-1 rounded-2xl border border-white/5">
              <MobileTab label="Inbox" active={activeTab === 'incoming'} onClick={() => setActiveTab('incoming')} />
              <MobileTab label="Active" active={activeTab === 'active'} onClick={() => setActiveTab('active')} />
              <MobileTab label="Done" active={activeTab === 'completed'} onClick={() => setActiveTab('completed')} />
            </div>

            {/* Project List */}
            <AnimatePresence mode="wait">
              {displayList.length === 0 ? (
                <EmptyState />
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  exit={{ opacity: 0, y: -20 }}
                  className="grid grid-cols-1 gap-6"
                >
                  {displayList.map((req) => (
                    <ProjectListItem key={req.id} req={req} onClick={() => openModal(req)} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </main>
      </div>

      {/* MODAL / CRM OVERLAY */}
      <AnimatePresence>
        {selectedReq && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-xl"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
              className="bg-zinc-900 border border-white/10 rounded-[3rem] shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col print:hidden"
            >
              {/* Modal Header */}
              <div className="p-8 border-b border-white/5 flex justify-between items-center bg-zinc-900/50 backdrop-blur-md">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500 to-purple-600 flex items-center justify-center shadow-lg">
                    <Briefcase size={28} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black">{selectedReq.businessNiche}</h2>
                    <p className="text-zinc-500 font-mono text-sm tracking-widest">{selectedReq.id} • {selectedReq.date}</p>
                  </div>
                </div>
                <button onClick={closeModal} className="w-12 h-12 rounded-full hover:bg-white/10 flex items-center justify-center transition">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-10">
                
                <div className="grid lg:grid-cols-2 gap-12">
                  
                  {/* Left: Project Intel */}
                  <div className="space-y-10">
                    
                    <section>
                      <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                        <Layers size={14} className="text-blue-400" /> System Architecture Parameters
                      </h4>
                      <div className="flex flex-wrap gap-3">
                        {selectedReq.features.map(f => (
                          <span key={f} className="px-5 py-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-sm font-medium shadow-inner">
                            {f}
                          </span>
                        ))}
                      </div>
                    </section>

                    <section>
                      <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                        <Check size={14} className="text-emerald-400" /> Pipeline Control
                      </h4>
                      {selectedReq.status.includes('pending') ? (
                        <button 
                          onClick={handleAcceptProject}
                          className="w-full py-5 rounded-3xl bg-white text-black font-black text-xl hover:scale-[1.02] transition-all shadow-[0_20px_50px_rgba(255,255,255,0.1)] mb-4"
                        >
                          Initialize Project Nexus
                        </button>
                      ) : (
                        <div className="p-6 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center gap-3">
                          <CheckCircle2 size={24} /> Project High-Active
                        </div>
                      )}
                      
                      <button 
                        onClick={() => setShowBill(true)}
                        className="w-full py-5 rounded-3xl bg-zinc-800 border border-zinc-700 text-white font-bold text-lg hover:bg-zinc-700 transition-all flex items-center justify-center gap-3"
                      >
                        <FileText size={22} className="text-blue-400" /> Configuration Billing Engine
                      </button>
                    </section>

                  </div>

                  {/* Right: Operational Override */}
                  <div className="bg-zinc-950 p-10 rounded-[2.5rem] border border-white/5 shadow-inner">
                    <h4 className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-8 flex items-center gap-2">
                      <Edit size={16} /> Operational Override Form
                    </h4>

                    <div className="space-y-8">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 block">Project Name</label>
                          <input 
                            type="text" 
                            className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-white focus:outline-none focus:border-purple-500 transition-all"
                            value={editNiche}
                            onChange={(e) => setEditNiche(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 block">Industry</label>
                          <input 
                            type="text" 
                            className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-white focus:outline-none focus:border-purple-500 transition-all"
                            value={editIndustry}
                            onChange={(e) => setEditIndustry(e.target.value)}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 block">Calculated Quote ($)</label>
                        <div className="relative">
                          <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={20} />
                          <input 
                            type="number" 
                            className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl pl-12 p-4 text-white focus:outline-none focus:border-purple-500 transition-all font-mono text-xl"
                            value={editPrice}
                            onChange={(e) => setEditPrice(e.target.value)}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 block">System Directive Message</label>
                        <textarea 
                          rows={4}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-white focus:outline-none focus:border-purple-500 transition-all resize-none font-light leading-relaxed"
                          value={editMessage}
                          onChange={(e) => setEditMessage(e.target.value)}
                        />
                      </div>

                      <div className="flex gap-4">
                        <button 
                          onClick={handleUpdate}
                          className="flex-grow py-4 rounded-2xl bg-zinc-800 border border-zinc-700 text-zinc-100 font-black hover:bg-zinc-700 transition-all"
                        >
                          Commit Overrides
                        </button>
                        <button 
                          onClick={() => handleDeleteProject(selectedReq.id)}
                          className="px-6 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 hover:bg-rose-500 hover:text-white transition-all"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BILLING OVERLAY */}
      <AnimatePresence>
        {showBill && selectedReq && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-zinc-950/95 backdrop-blur-2xl overflow-y-auto print:p-0 print:bg-white">
            
            <div className="w-full max-w-4xl bg-zinc-900 border border-white/10 rounded-[3rem] shadow-2xl overflow-hidden print:shadow-none print:border-none print:rounded-none print:bg-white flex flex-col max-h-[90vh] print:max-h-full">
              
              <div className="p-8 border-b border-white/5 flex justify-between items-center bg-zinc-900/50 print:hidden">
                <h3 className="text-2xl font-black">Invoice Generator <span className="text-zinc-500 font-light">Pro</span></h3>
                <div className="flex gap-4">
                  <button onClick={handlePrint} className="p-3 rounded-full bg-blue-500 text-white hover:scale-110 transition shadow-lg">
                    <Printer size={20} />
                  </button>
                  <button onClick={() => setShowBill(false)} className="p-3 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-white transition">
                    <X size={20} />
                  </button>
                </div>
              </div>

              <div className="flex-grow overflow-y-auto p-10 md:p-16 print:overflow-visible print:p-0">
                
                {/* INVOICE CONTENT */}
                <div ref={printRef} className="bg-white text-zinc-900 p-12 md:p-20 shadow-2xl relative min-h-screen print:shadow-none print:min-h-0 printable-invoice">
                  
                  {/* Digital Stamp */}
                  <div className="absolute bottom-20 right-20 w-48 h-48 border-4 border-rose-500/20 rounded-full flex flex-col items-center justify-center rotate-[-15deg] pointer-events-none opacity-60">
                    <div className="w-40 h-40 border-2 border-rose-500/30 rounded-full flex flex-col items-center justify-center p-4 text-center">
                       <ShieldCheck size={40} className="text-rose-500 mb-2" />
                       <span className="text-[10px] font-black text-rose-500 uppercase tracking-tighter">Verified Official</span>
                       <span className="text-[8px] font-bold text-rose-400 uppercase tracking-widest mt-1">RK TECH HUB</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-start mb-20">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center shadow-lg">
                          <span className="text-white font-black text-xs">RK</span>
                        </div>
                        <span className="text-xl font-black tracking-tight text-zinc-900 uppercase">RK Tech Hub</span>
                      </div>
                      <p className="text-zinc-500 text-sm font-medium">Digital Systems Engineering</p>
                      <p className="text-zinc-500 text-sm">contact@rktechhub.com</p>
                    </div>
                    <div className="text-right">
                      <h1 className="text-5xl font-black text-zinc-200 tracking-tighter uppercase mb-2">Invoice</h1>
                      <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">ID: {selectedReq.id}</p>
                      <p className="text-zinc-500 text-xs mt-1">{selectedReq.date}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-10 mb-20">
                    <div>
                      <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-4">Client Parameters</h4>
                      <p className="text-xl font-black text-zinc-900 mb-1">{selectedReq.businessNiche}</p>
                      <p className="text-zinc-500 text-sm">{selectedReq.industryType} Specialized Services</p>
                    </div>
                    <div className="text-right">
                      <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-4">Project Status</h4>
                      <p className="text-xl font-black text-emerald-600 uppercase tracking-tight">Active Production</p>
                    </div>
                  </div>

                  {/* Line Items Editor (Hidden in Print) */}
                  <div className="mb-10 print:hidden bg-zinc-50 p-6 rounded-2xl border border-zinc-200">
                    <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2"><Plus size={14}/> Add Billing Itemized Row</h4>
                    <div className="space-y-3">
                      {billItems.map((item, idx) => (
                        <div key={idx} className="flex gap-3">
                           <input placeholder="Service Description" className="flex-grow p-3 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" value={item.desc} onChange={(e) => updateBillItem(idx, 'desc', e.target.value)} />
                           <input type="number" placeholder="Cost" className="w-32 p-3 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono" value={item.price} onChange={(e) => updateBillItem(idx, 'price', e.target.value)} />
                           <button onClick={() => removeBillItem(idx)} className="p-3 text-rose-500 hover:bg-rose-50 transition rounded-xl"><X size={18} /></button>
                        </div>
                      ))}
                      <button onClick={addBillItem} className="w-full py-2 border-2 border-dashed border-zinc-300 rounded-xl text-zinc-400 hover:text-zinc-600 hover:border-zinc-400 transition text-xs font-bold uppercase tracking-widest">Add Line Item</button>
                    </div>
                    <button onClick={handleUpdate} className="mt-6 w-full py-3 bg-zinc-900 text-white rounded-xl font-bold text-sm">Save Bill Config</button>
                  </div>

                  <table className="w-full text-left mb-20 border-collapse">
                    <thead>
                      <tr className="border-b-2 border-zinc-200">
                        <th className="py-5 font-black text-xs uppercase tracking-widest text-zinc-400">Description of Service Layer</th>
                        <th className="py-5 text-right font-black text-xs uppercase tracking-widest text-zinc-400">Price Component</th>
                      </tr>
                    </thead>
                    <tbody>
                      {billItems.map((item, i) => (
                        <tr key={i} className="border-b border-zinc-100">
                          <td className="py-6 font-bold text-zinc-800">{item.desc}</td>
                          <td className="py-6 text-right font-mono font-bold text-zinc-900">${item.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="flex justify-between items-end">
                    <div className="max-w-[50%]">
                       <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-4">Terms & Directives</h4>
                       <p className="text-zinc-600 text-sm italic font-medium leading-relaxed">{selectedReq.adminMessage || "This project is governed by RK Tech Hub standard service level agreements."}</p>
                    </div>
                    <div className="text-right">
                       <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-4">Total Amount Payable</h4>
                       <p className="text-6xl font-black text-zinc-900 tracking-tighter">${totalBill}</p>
                    </div>
                  </div>

                  <div className="mt-32 pt-10 border-t border-zinc-100 text-center">
                    <p className="text-[10px] text-zinc-400 font-black uppercase tracking-[0.3em]">Igniting the Digital Future • Zero-G Systems</p>
                  </div>

                </div>

              </div>

            </div>

          </div>
        )}
      </AnimatePresence>

      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          .printable-invoice, .printable-invoice * { visibility: visible !important; }
          .printable-invoice { 
            position: absolute !important; 
            left: 0 !important; 
            top: 0 !important; 
            width: 100% !important; 
            margin: 0 !important;
            padding: 40px !important;
          }
          header, footer, aside, button, nav { display: none !important; }
        }
      `}</style>

    </div>
  );
}

function SidebarLink({ icon: Icon, label, active, onClick, count }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${active ? 'bg-white/10 text-white shadow-lg ring-1 ring-white/10' : 'text-zinc-500 hover:text-white hover:bg-white/5'}`}
    >
      <div className="flex items-center gap-3">
        <Icon size={18} />
        <span className="font-bold text-sm tracking-tight">{label}</span>
      </div>
      {count > 0 && (
        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${active ? 'bg-white text-black' : 'bg-zinc-800 text-zinc-400'}`}>
          {count}
        </span>
      )}
    </button>
  );
}

function MobileTab({ label, active, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`flex-grow py-3 rounded-xl font-bold text-sm transition-all ${active ? 'bg-zinc-800 text-white shadow-xl' : 'text-zinc-500 hover:text-zinc-300'}`}
    >
      {label}
    </button>
  );
}

function StatCard({ label, val, icon: Icon, color, bg }) {
  return (
    <div className="bg-zinc-900/60 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-8 flex items-center gap-6 shadow-xl">
      <div className={`w-14 h-14 rounded-2xl ${bg} ${color} flex items-center justify-center`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-zinc-500 text-sm font-bold uppercase tracking-wider mb-1">{label}</p>
        <p className="text-3xl font-black">{val}</p>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="p-20 border-2 border-dashed border-zinc-800 rounded-[3rem] text-center bg-zinc-900/20 backdrop-blur-md"
    >
      <Database size={64} className="mx-auto text-zinc-700 mb-6" strokeWidth={1} />
      <p className="text-zinc-400 text-2xl font-light tracking-wide mb-2">No data blocks detected.</p>
      <p className="text-zinc-600 text-sm">Awaiting client payload transmissions.</p>
    </motion.div>
  );
}

function ProjectListItem({ req, onClick }) {
  return (
    <motion.div 
      onClick={onClick}
      whileHover={{ y: -5 }}
      className="p-8 rounded-[2.5rem] bg-zinc-900/40 backdrop-blur-xl border border-white/5 hover:border-blue-500/30 transition-all cursor-pointer group flex flex-col md:flex-row md:items-center justify-between gap-6"
    >
      <div className="flex items-center gap-6">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-all group-hover:scale-110 ${req.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
          {req.status === 'active' ? <Briefcase size={24} /> : <Terminal size={24} />}
        </div>
        <div>
          <h3 className="text-2xl font-black text-white group-hover:text-blue-400 transition-colors">{req.businessNiche}</h3>
          <p className="text-zinc-500 font-mono text-xs">{req.id} • {req.date}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="text-right hidden sm:block">
           <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Estimated Value</p>
           <p className="text-xl font-black text-white">${req.priceQuote || '0'}</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
          <MoreHorizontal size={20} />
        </div>
      </div>
    </motion.div>
  );
}
