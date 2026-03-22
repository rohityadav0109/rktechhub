"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "Starter Orb",
      price: "999",
      desc: "Perfect for foundational digital presence.",
      features: ["Custom Landing Page", "Responsive Design", "Basic SEO Setup", "1 Week Delivery"],
      color: "from-blue-500 to-cyan-400"
    },
    {
      name: "Rktechhub Pro",
      price: "2,4990",
      desc: "Full-scale multi-page system with premium UI.",
      features: ["Up to 5 Pages", "Framer Motion Animations", "Advanced SEO & Analytics", "Priority Support", "2 Weeks Delivery"],
      color: "from-indigo-500 to-purple-500",
      recommended: true
    },
    {
      name: "Rktechhub Enterprise",
      price: "Custom",
      desc: "For complex web apps and massive scale.",
      features: ["Full Stack Engineering", "Database Architecture", "Custom Admin Dashboard", "Dedicated Support"],
      color: "from-fuchsia-500 to-rose-500"
    }
  ];

  return (
    <section className="py-32 bg-zinc-950 text-white relative overflow-hidden">
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 15, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/20 blur-[150px] rounded-full pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
              Transparent <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(99,102,241,0.3)]">Pricing</span>
            </h2>
            <p className="text-zinc-400 text-lg md:text-xl font-light">
              Invest in digital products that elevate your brand and drastically multiply your ROI.
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-center">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -15, scale: 1.02 }}
              className={`relative p-8 md:p-10 rounded-[2.5rem] bg-zinc-900/60 backdrop-blur-2xl border ${plan.recommended ? 'border-indigo-500/50 shadow-[0_0_50px_rgba(99,102,241,0.15)] z-10' : 'border-white/5 z-0'} transition-all duration-500`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-[0_0_20px_rgba(99,102,241,0.5)]">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-zinc-400 text-sm h-10 font-light">{plan.desc}</p>

              <div className="my-8">
                <span className="text-5xl font-black tracking-tight">{plan.price}</span>
              </div>

              <ul className="space-y-4 mb-10">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-3 text-zinc-300 font-light">
                    <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex flex-shrink-0 items-center justify-center">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a href="/contact" className={`block text-center w-full py-4 rounded-full font-bold transition-all ${plan.recommended ? 'bg-gradient-to-r ' + plan.color + ' text-white shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] hover:scale-105' : 'bg-zinc-800 border border-zinc-700 text-white hover:bg-zinc-700'}`}>
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}