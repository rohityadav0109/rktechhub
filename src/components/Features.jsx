import { motion } from "framer-motion";
import {
  Layers, Rocket, ShieldCheck, Code2, Database,
  Server, GitBranch, Cloud, Settings, MonitorSmartphone
} from "lucide-react";

const features = [
  { title: "Clean Architecture", description: "Structured and modular architecture that makes systems perfectly scalable and maintainable.", icon: Layers },
  { title: "High Performance", description: "Blazing fast systems focused on absolute speed, reliability and seamless UX.", icon: Rocket },
  { title: "Secure Systems", description: "Security-first development with strict authentication and modern validation.", icon: ShieldCheck },
  { title: "Modern Frontend", description: "React and Next.js based frontend with gravity-defying interactive UIs.", icon: Code2 },
  { title: "Backend Engineering", description: "Powerful APIs and robust backend engines built using scalable Node.js architecture.", icon: Server },
  { title: "Database Design", description: "Optimized database structures with highly efficient relationships and indexing.", icon: Database },
  { title: "Git Collaboration", description: "Professional Git workflows with clean commits and enterprise-level branching.", icon: GitBranch },
  { title: "Cloud Ready", description: "Dockerized, deployment-ready applications engineered for modern cloud environments.", icon: Cloud },
  { title: "Scalable Config", description: "Environment based config with advanced logging, monitoring and fluid scaling.", icon: Settings },
  { title: "Device Responsive", description: "Mobile-first interfaces that work with absolute fluidity across all screen sizes.", icon: MonitorSmartphone },
];

export default function FeaturesSection() {
  return (
    <section className="relative py-32 bg-zinc-950 text-white overflow-hidden">

      {/* Background Glows */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0], opacity: [0.1, 0.2, 0.1] }} 
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-blue-600/20 blur-[150px] rounded-full pointer-events-none" 
      />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black mb-6 tracking-tight"
          >
            Why Choose
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(99,102,241,0.3)]">
              {" "}RK Tech Hub
            </span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-lg md:text-xl leading-relaxed font-light"
          >
            I engineer massive, infinitely scalable and hyper-performance systems
            that help businesses rapidly conquer the digital frontier.
          </motion.p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative p-8 rounded-[2rem] bg-zinc-900/60 backdrop-blur-2xl border border-white/5 hover:border-blue-500/30 hover:bg-zinc-800/80 transition-all duration-300 overflow-hidden shadow-xl"
            >
              {/* Internal Glow on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 via-indigo-500/0 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              <div className="mb-6 inline-flex p-4 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)] group-hover:bg-blue-500 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-300">
                <feature.icon size={26} strokeWidth={1.5} />
              </div>

              <h3 className="text-xl font-bold mb-3 tracking-tight group-hover:text-blue-300 transition-colors">
                {feature.title}
              </h3>

              <p className="text-zinc-400 font-light text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}