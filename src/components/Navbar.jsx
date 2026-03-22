"use client";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, Rocket, Shield, Lock, Terminal } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setOpen(false);
  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${scrolled
          ? "py-3 bg-zinc-950/80 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
          : "py-6 bg-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Modern Logo */}
        <Link to="/" onClick={closeMenu} className="group flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700 flex items-center justify-center shadow-[0_0_20px_rgba(79,70,229,0.4)]"
          >
            <Rocket size={20} className="text-white" />
          </motion.div>
          <div className="flex flex-col tracking-tighter">
            <span className="text-xl font-black text-white leading-none">RK TECH HUB</span>
            <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.3em]">web developer</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-10">
          {[
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Projects", path: "/projects" },
            { name: "Pricing", path: "/pricing" },
            { name: "Contact", path: "/contact" }
          ].map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="relative group py-2"
            >
              <span className={`text-sm font-bold tracking-tight transition-colors duration-300 ${isActive(item.path) ? "text-white" : "text-zinc-500 group-hover:text-zinc-300"
                }`}>
                {item.name}
              </span>
              {isActive(item.path) && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                />
              )}
            </Link>
          ))}
        </nav>

        {/* CTA Area */}
        <div className="hidden md:flex items-center gap-6">

          {/* LOGIN DROPDOWN */}
          <div className="relative group py-2">
            <button className="flex items-center gap-2 text-sm font-bold text-zinc-400 group-hover:text-white transition-all bg-white/5 px-4 py-2 rounded-xl border border-white/5 group-hover:border-white/20">
              <Lock size={14} />
              Portal <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
            </button>

            <div className="absolute top-full right-0 mt-2 w-56 p-2 bg-zinc-900/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
              <Link to="/login" className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-blue-400 hover:bg-blue-500/10 rounded-xl transition-all">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center"><Shield size={16} /></div>
                Client Hub
              </Link>
              <Link to="/admin" className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all">
                <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center"><Terminal size={16} /></div>
                Admin Nexus
              </Link>
            </div>
          </div>

          <Link
            to="/contact"
            className="px-6 py-2.5 rounded-xl bg-white text-black font-black text-sm hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all duration-300"
          >
            Start Project
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile Menu Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-zinc-950/95 backdrop-blur-3xl border-b border-white/10 p-6 flex flex-col gap-8 shadow-2xl"
          >
            <nav className="flex flex-col gap-6">
              {[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                { name: "Projects", path: "/projects" },
                { name: "Pricing", path: "/pricing" },
                { name: "Contact", path: "/contact" }
              ].map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={closeMenu}
                  className={`text-2xl font-black tracking-tight ${isActive(item.path) ? "text-blue-500" : "text-zinc-500"}`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="h-px bg-white/5" />

            <div className="flex flex-col gap-4">
              <Link to="/login" onClick={closeMenu} className="flex items-center gap-4 p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold">
                <Shield size={20} /> Client Hub
              </Link>
              <Link to="/admin" onClick={closeMenu} className="flex items-center gap-4 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 font-bold">
                <Terminal size={20} /> Admin Nexus
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}