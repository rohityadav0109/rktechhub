import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Github, Linkedin, Instagram, Mail, ArrowRight } from 'lucide-react';

export default function Footer() {
  const links = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' }
  ];

  const socials = [
    { icon: Twitter, href: 'https://x.com/rohityadav_0109' },
    { icon: Github, href: 'https://github.com/rohityadav0109' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/rohit-yadav-14b4411b2' },
    { icon: Instagram, href: 'https://www.instagram.com/rohityadav_0109/' }
  ];

  return (
    <footer className="relative bg-zinc-950 text-white overflow-hidden pt-20 pb-10 border-t border-white/5">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">

          {/* Brand Col */}
          <div className="md:col-span-5 lg:col-span-4">
            <Link to="/" className="inline-block mb-6">
              <span className="text-3xl font-black tracking-tight text-white flex items-center gap-2">
                RK<span className="text-blue-500 drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]">TechHub</span>
              </span>
            </Link>
            <p className="text-zinc-400 font-light leading-relaxed mb-8 max-w-sm">
              Engineering massive digital experiences. We build intelligent, hyper-fast systems that break boundaries.
            </p>
            <div className="flex gap-4">
              {socials.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 hover:border-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] transition-all duration-300"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Col */}
          <div className="md:col-span-3 lg:col-span-2 lg:col-start-7">
            <h4 className="text-lg font-bold mb-6 tracking-tight">Navigation</h4>
            <ul className="space-y-4">
              {links.map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-zinc-400 hover:text-blue-400 transition-colors inline-block hover:translate-x-2 duration-300">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div className="md:col-span-4 lg:col-span-3">
            <h4 className="text-lg font-bold mb-6 tracking-tight">Stay Connected</h4>
            <div className="space-y-4">
              <a href="mailto:rktechhub@gmail.com" className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors group p-3 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-blue-500/50 max-w-xs">
                <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <Mail size={16} />
                </div>
                <span className="text-sm font-medium">yadavrr9784@gmail.com</span>
              </a>
              <Link to="/contact" className="flex items-center justify-between text-zinc-400 hover:text-white transition-colors group p-3 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-indigo-500/50 max-w-xs">
                <span className="text-sm font-medium pl-2">Start a Project</span>
                <ArrowRight size={16} className="text-zinc-600 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-500 text-sm font-light">
            © {new Date().getFullYear()} RK Tech Hub. Igniting the future.
          </p>
          <div className="flex gap-6 text-sm text-zinc-500 font-light">
            <Link to="/login" className="hover:text-zinc-300 transition-colors">Client Tunnel</Link>
            <Link to="/admin" className="hover:text-zinc-300 transition-colors">Admin Nexus</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}