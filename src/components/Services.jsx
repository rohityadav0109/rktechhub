"use client";

import { motion } from "framer-motion";
import { Code2, LayoutDashboard, MessageCircle, Rocket, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Services() {
  const services = [
    {
      title: "Modern Frontend Engineering",
      desc: "Ultra-fast interfaces built with Next.js and React focused on performance, SEO and premium UX.",
      icon: Code2,
      color: "from-blue-500 to-cyan-400"
    },
    {
      title: "WhatsApp Commerce Systems",
      desc: "Convert WhatsApp conversations into automated high-conversion sales systems.",
      icon: MessageCircle,
      color: "from-emerald-400 to-teal-500"
    },
    {
      title: "Admin Dashboards",
      desc: "Powerful dashboards to control users, analytics, products and business operations.",
      icon: LayoutDashboard,
      color: "from-purple-500 to-indigo-500"
    },
    {
      title: "Performance & SEO",
      desc: "Web systems engineered for speed, Core Web Vitals and long-term search growth.",
      icon: Rocket,
      color: "from-rose-400 to-orange-500"
    },
  ];

  return (
    <main className="bg-zinc-950 text-white overflow-hidden relative min-h-screen pb-20">

      {/* Glow Backgrounds */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 12, repeat: Infinity, delay: 2 }}
        className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none"
      />

      {/* HERO SECTION */}
      <section className="pt-36 pb-20 text-center relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block mb-4 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-bold tracking-widest uppercase"
          >
            My Expertise
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black leading-tight tracking-tight"
          >
            Services by
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(99,102,241,0.3)]">
              {" "}RK Tech Hub
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-8 text-xl text-zinc-400 leading-relaxed max-w-3xl mx-auto font-light"
          >
            I design and engineer scalable web systems that power modern
            businesses — from floating frontend experiences to full production platforms.
          </motion.p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="pb-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group p-10 rounded-[2rem] bg-zinc-900/50 backdrop-blur-xl border border-white/5 hover:border-blue-500/40 hover:shadow-[0_20px_40px_rgba(59,130,246,0.15)] transition-all duration-500 relative overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

              <div className={`mb-8 inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br ${service.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                <service.icon size={30} />
              </div>

              <h2 className="text-3xl font-bold text-white mb-5 tracking-tight">
                {service.title}
              </h2>
              <p className="text-zinc-400 leading-relaxed text-lg font-light">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="pb-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-4xl md:text-5xl font-black mb-20 tracking-tight text-white"
          >
            How We Build
            <span className="text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]"> Serious Systems</span>
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            <ProcessCard
              delay={0}
              title="Architecture"
              desc="Clean and infinitely scalable architecture built for maintainability and hyper-growth."
            />
            <ProcessCard
              delay={0.1}
              title="Engineering"
              desc="Production-ready development strictly focused on speed, security, and absolute reliability."
            />
            <ProcessCard
              delay={0.2}
              title="Deployment"
              desc="Optimized deployment pipelines with zero-downtime monitoring and continuous performance tracking."
            />
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="pb-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="rounded-[3rem] bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-16 text-center shadow-[0_20px_50px_rgba(79,70,229,0.4)] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 blur-[80px] rounded-full pointer-events-none"></div>

            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight relative z-10">
              Ready to join Rk Tech Hub
            </h2>
            <p className="mt-6 text-xl text-indigo-100 font-light max-w-2xl mx-auto relative z-10">
              Let’s create something breathtaking and powerful for your business.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 mt-10 px-10 py-5 bg-white text-indigo-900 font-bold rounded-full hover:scale-110 hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-all duration-300 relative z-10 group"
            >
              Start a Project
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

function ProcessCard({ title, desc, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ y: -8 }}
      className="p-10 rounded-[2rem] bg-zinc-900/40 border border-white/5 backdrop-blur-xl text-center hover:border-indigo-500/40 hover:bg-zinc-900/60 transition-all duration-500"
    >
      <div className="w-12 h-12 mx-auto bg-indigo-500/20 rounded-full flex items-center justify-center mb-6">
        <div className="w-4 h-4 rounded-full bg-indigo-400 shadow-[0_0_15px_rgba(129,140,248,0.8)]"></div>
      </div>
      <h3 className="text-2xl font-bold text-white tracking-tight mb-4">
        {title}
      </h3>
      <p className="text-zinc-400 leading-relaxed font-light">
        {desc}
      </p>
    </motion.div>
  );
}