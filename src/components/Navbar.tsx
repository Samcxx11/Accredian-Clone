'use client';
import { useState, useEffect } from 'react';

const navLinks = [
  { label:'Platform', href:'#platform' },
  { label:'Programs', href:'#programs' },
  { label:'How It Works', href:'#how-it-works' },
  { label:'Testimonials', href:'#testimonials' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'nav-blur shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm">A</div>
          <span style={{ fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:'1.1rem', letterSpacing:'-0.02em' }}>
            Accredian<span className="gradient-text">Enterprise</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(l => (
            <a key={l.label} href={l.href} className="text-sm text-slate-400 hover:text-white transition-colors font-medium">{l.label}</a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a href="#contact" className="btn-primary" style={{ padding:'9px 22px' }}>Get a Demo</a>
        </div>

        <button className="md:hidden flex flex-col gap-1.5 p-1" onClick={() => setOpen(!open)} aria-label="menu">
          <span className={`block w-6 h-0.5 bg-slate-300 transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-slate-300 transition-all ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-slate-300 transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {open && (
        <div className="md:hidden nav-blur border-t border-white/10 px-6 py-4 flex flex-col gap-4">
          {navLinks.map(l => (
            <a key={l.label} href={l.href} className="text-slate-300 text-sm font-medium" onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#contact" className="btn-primary mt-2 justify-center" style={{ padding:'10px' }}>Get a Demo</a>
        </div>
      )}
    </nav>
  );
}
