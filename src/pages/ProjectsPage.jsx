import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    title: "Astra E-Commerce",
    category: "Full Stack Platform",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
    color: "from-blue-500 to-indigo-500"
  },
  {
    title: "Nova Dashboard",
    category: "SaaS Admin Panel",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Zero-G FinTech App",
    category: "Mobile Web App",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    color: "from-emerald-400 to-cyan-500"
  },
  {
    title: "Aurora Crypto Exchange",
    category: "Web3 Interface",
    image: "https://images.unsplash.com/photo-1621504450181-5d356f61d307?w=800&q=80",
    color: "from-amber-400 to-orange-500"
  },
  {
    title: "Nebula CRM",
    category: "Enterprise Software",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    color: "from-indigo-400 to-blue-600"
  },
  {
    title: "Quantum AI Chat",
    category: "Machine Learning UI",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    color: "from-fuchsia-500 to-purple-600"
  }
];

export default function ProjectsPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-zinc-950 text-white relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-full h-[500px] bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none"></div>
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 15, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 blur-[150px] rounded-full pointer-events-none"
      />

      <div className="container mx-auto px-6 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-bold tracking-widest uppercase">
            Portfolio
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
            Experience to <br />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(99,102,241,0.3)]">
              Digital Excellence
            </span>
          </h1>
          <p className="text-zinc-400 text-xl font-light">
            A curated showcase of digital products engineered to leave a lasting impact through extraordinary design and performance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 3) * 0.15, duration: 0.6 }}
              whileHover={{ y: -15, scale: 1.02 }}
              className="group relative h-[450px] rounded-[2.5rem] bg-zinc-900 border border-white/10 overflow-hidden cursor-pointer shadow-2xl"
            >
              {/* Image Background */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-30 group-hover:opacity-50"
                style={{ backgroundImage: `url(${project.image})` }}
              ></div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent"></div>

              {/* Content */}
              <div className="absolute inset-0 p-10 flex flex-col justify-end pointer-events-none">
                <div className={`w-12 h-1 mb-6 rounded-full bg-gradient-to-r ${project.color} group-hover:w-24 transition-all duration-500`}></div>
                <p className="text-indigo-300 font-semibold mb-2 tracking-wider text-xs uppercase">{project.category}</p>
                <h3 className="text-3xl font-bold text-white mb-4 tracking-tight group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>

                {/* Hidden Button that reveals on hover */}
                <div className="overflow-hidden">
                  <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    className="flex items-center gap-2 text-white font-semibold transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    View Project <ArrowUpRight size={20} className="text-blue-400" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-28 mb-16 text-center"
        >
          <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-5 rounded-full border border-blue-500/30 text-blue-400 font-bold hover:bg-blue-500 hover:text-white hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transition-all duration-300 transform hover:scale-105">
            Discuss Your Project Ideas 👋
          </Link>
        </motion.div>

      </div>
    </div>
  );
}
