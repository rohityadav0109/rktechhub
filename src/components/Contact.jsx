"use client";

import { Mail, MessageCircle, Clock, ShieldCheck, Send } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [business, setBusiness] = useState("");
  const [notes, setNotes] = useState("");

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const message = `
Hello RK Tech Hub,

I want to build a premium digital product for my ${business} business.

Name: ${name}
Mobile: ${mobile}
Business: ${business}

Additional Details:
${notes}
`;
    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = "916367446220";
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
  };

  return (
    <main className="bg-zinc-950 text-white min-h-screen relative overflow-hidden">

      {/* Background Orbs */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 15, repeat: Infinity }}
        className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-blue-600/20 blur-[150px] rounded-full pointer-events-none"
      />

      {/* HERO */}
      <section className="pt-32 pb-16 text-center px-6 relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-black mb-6 tracking-tight"
        >
          Contact <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(99,102,241,0.3)]">RK Tech Hub</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-zinc-400 text-lg md:text-xl font-light max-w-2xl mx-auto"
        >
          Tell me about your vision and let's engineer a zero-gravity, high-performance web system for your brand.
        </motion.p>
      </section>

      {/* CONTACT SECTION */}
      <section className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 px-6 pb-24 relative z-10">

        {/* FORM */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-zinc-900/60 backdrop-blur-2xl p-10 md:p-12 rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[50px] rounded-full pointer-events-none"></div>

          <h2 className="text-3xl font-bold mb-3 tracking-tight">Initiate Project</h2>
          <p className="text-zinc-400 font-light mb-8">Send your details directly via WhatsApp for an immediate response.</p>

          <form onSubmit={handleWhatsAppSubmit} className="space-y-5 relative z-10">
            <input
              required
              placeholder="Your Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-4 rounded-2xl bg-zinc-950/80 border border-zinc-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-zinc-600"
            />
            <input
              required
              placeholder="Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full p-4 rounded-2xl bg-zinc-950/80 border border-zinc-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-zinc-600"
            />
            <input
              required
              placeholder="Business Name"
              value={business}
              onChange={(e) => setBusiness(e.target.value)}
              className="w-full p-4 rounded-2xl bg-zinc-950/80 border border-zinc-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-zinc-600"
            />
            <textarea
              required
              rows={4}
              placeholder=" Project Details..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-4 rounded-2xl bg-zinc-950/80 border border-zinc-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all resize-none placeholder:text-zinc-600"
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:scale-[1.02] shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] transition-all duration-300"
            >
              Launch via WhatsApp
              <Send size={20} />
            </button>
          </form>
        </motion.div>

        {/* CONTACT INFO */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-10 flex flex-col justify-center"
        >
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-2">Direct Uplink</h2>
            <p className="text-zinc-400 font-light mb-8">Reach out across multiple channels.</p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-5 p-4 rounded-2xl bg-zinc-900/40 border border-white/5 hover:border-blue-500/30 transition-colors">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-sm text-zinc-400">Email Comm</p>
                <p className="font-semibold tracking-wide">yadavrr9784@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-5 p-4 rounded-2xl bg-zinc-900/40 border border-white/5 hover:border-blue-500/30 transition-colors">
              <div className="w-12 h-12 rounded-full bg-green-500/10 text-green-400 flex items-center justify-center">
                <MessageCircle size={20} />
              </div>
              <div>
                <p className="text-sm text-zinc-400">WhatsApp Instant</p>
                <p className="font-semibold tracking-wide">+91 63674 46220</p>
              </div>
            </div>

            <div className="flex items-center gap-5 p-4 rounded-2xl bg-zinc-900/40 border border-white/5 hover:border-purple-500/30 transition-colors">
              <div className="w-12 h-12 rounded-full bg-purple-500/10 text-purple-400 flex items-center justify-center">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-sm text-zinc-400">Confidentiality</p>
                <p className="font-semibold tracking-wide">100% Secure Discussions</p>
              </div>
            </div>

            <div className="flex items-center gap-5 p-4 rounded-2xl bg-zinc-900/40 border border-white/5 hover:border-blue-500/30 transition-colors">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-sm text-zinc-400">Response ETA</p>
                <p className="font-semibold tracking-wide">&lt; 24 Hours Guaranteed</p>
              </div>
            </div>
          </div>
        </motion.div>

      </section>

      {/* FOOTER NOTE */}
      <section className="text-center pb-10 text-zinc-500 font-light px-6 relative z-10">
        RK Tech Hub seamlessly bridges the gap between gravity and digital limits.
      </section>
    </main>
  );
}