'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import { Search, User, Menu, X, Play, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const VIDEO = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_094145_4a271a6c-3869-4f1c-8aa7-aeb0cb227994.mp4';

const LINKS = [
  { label: 'Platform',     href: '#platform' },
  { label: 'Programs',     href: '#programs' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Testimonials', href: '#testimonials' },
];

const SUGGESTIONS = [
  { icon: '🎓', text: 'Data Science & AI Programs' },
  { icon: '🚀', text: 'Product Management Certification' },
  { icon: '☁️', text: 'Cloud & DevOps Bootcamp' },
  { icon: '🏆', text: 'Leadership & Executive Development' },
  { icon: '📊', text: 'Business Analytics Masterclass' },
  { icon: '💼', text: 'General Management Program' },
];

function A({ d, cls = '', children }: { d: number; cls?: string; children: React.ReactNode }) {
  return (
    <div className={`bfu ${cls}`} style={{ animationDelay: `${d}ms` }}>
      {children}
    </div>
  );
}

export default function Hero() {
  const vRef     = useRef<HTMLVideoElement>(null);
  const rafRef   = useRef<number | null>(null);
  const fading   = useRef(false);

  const [menuOpen,   setMenu]     = useState(false);
  const [searchOpen, setSearch]   = useState(false);
  const [query,      setQuery]    = useState('');
  const [email,      setEmail]    = useState('');
  const [done,       setDone]     = useState(false);

  /* ── RAF video fade ── */
  const fade = useCallback((v: HTMLVideoElement, from: number, to: number, cb?: () => void) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const dur = 500; let t0: number | null = null;
    const step = (ts: number) => {
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / dur, 1);
      v.style.opacity = String(from + (to - from) * p);
      p < 1 ? (rafRef.current = requestAnimationFrame(step)) : (rafRef.current = null, cb?.());
    };
    rafRef.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    const v = vRef.current; if (!v) return;
    v.style.opacity = '0';
    const onCan  = () => { fade(v, 0, 1); v.removeEventListener('canplay', onCan); };
    const onTime = () => {
      if (!fading.current && v.duration && v.currentTime >= v.duration - 0.55) {
        fading.current = true; fade(v, parseFloat(v.style.opacity || '1'), 0);
      }
    };
    const onEnd  = () => {
      v.style.opacity = '0'; fading.current = false;
      setTimeout(() => { v.currentTime = 0; v.play().catch(() => {}); fade(v, 0, 1); }, 100);
    };
    v.addEventListener('canplay', onCan);
    v.addEventListener('timeupdate', onTime);
    v.addEventListener('ended', onEnd);
    return () => {
      v.removeEventListener('canplay', onCan);
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('ended', onEnd);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [fade]);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setSearch(false); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, []);

  const results = SUGGESTIONS.filter(s =>
    query === '' || s.text.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      {/* ─── Search overlay ─── */}
      <div className={`soverlay${searchOpen ? '' : ' off'}`} onClick={() => setSearch(false)}>
        <div className="sbox" onClick={e => e.stopPropagation()}>
          {/* Input row */}
          <div className="flex items-center gap-3 px-5"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <Search size={17} style={{ color: 'var(--t3)', flexShrink: 0 }} />
            <input
              autoFocus
              className="sinput"
              placeholder="Search programs, certifications, skills…"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            <button onClick={() => setSearch(false)}
              className="p-1 transition-colors"
              style={{ color: 'var(--t3)' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--t1)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--t3)')}>
              <X size={17} />
            </button>
          </div>

          {/* Results */}
          <div className="py-3" style={{ minHeight: 56 }}>
            {results.length === 0
              ? <div className="srow" style={{ color: 'var(--t3)' }}>No results found</div>
              : results.map(s => (
                <div key={s.text} className="srow"
                  onClick={() => { setQuery(s.text); setSearch(false); }}>
                  <span>{s.icon}</span>
                  <span>{s.text}</span>
                </div>
              ))
            }
          </div>

          {/* Footer hint */}
          <div className="px-5 py-3 flex items-center gap-3"
            style={{ borderTop: '1px solid rgba(255,255,255,0.05)', color: 'var(--t3)', fontSize: '.72rem' }}>
            <span>Press</span>
            <kbd style={{
              background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.1)',
              borderRadius: 5, padding: '1px 6px', fontSize: '.7rem', color: 'var(--t2)',
            }}>ESC</kbd>
            <span>to close</span>
          </div>
        </div>
      </div>

      {/* ─── Main hero ─── */}
      <section className="relative min-h-screen bg-black overflow-hidden flex flex-col">

        {/* Video */}
        <video ref={vRef} src={VIDEO} autoPlay muted playsInline loop={false}
          className="fixed inset-0 w-full h-full object-cover"
          style={{ opacity: 0, zIndex: 0 }} />

        {/* Bottom blur fade — NO dark overlay, only blur at bottom */}
        <div className="fixed inset-0 pointer-events-none"
          style={{
            zIndex: 1,
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 44%)',
            maskImage: 'linear-gradient(to top, black 0%, transparent 44%)',
          }} />

        {/* ─── Navbar ─── */}
        <nav className="relative z-50 px-4 sm:px-6 md:px-12 pt-5">
          {/* Transparent glass bar */}
          <div className="glass rounded-2xl px-5 py-3 flex items-center justify-between max-w-6xl mx-auto">

            {/* Logo */}
            <A d={0}>
              <a href="/" className="flex items-center gap-2.5 select-none">
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: '#fff', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontFamily: 'Sora,sans-serif',
                  fontWeight: 800, fontSize: '.85rem', color: '#000',
                }}>A</div>
                <span style={{ fontFamily: 'Sora,sans-serif', fontWeight: 700, fontSize: '1.05rem', letterSpacing: '-.02em' }}>
                  Accredian<span style={{ color: 'var(--t2)' }}>Enterprise</span>
                </span>
              </a>
            </A>

            {/* Desktop links */}
            <div className="hidden lg:flex items-center gap-8">
              {LINKS.map((l, i) => (
                <A key={l.label} d={70 + i * 45}>
                  <a href={l.href}
                    className="text-sm font-medium transition-colors"
                    style={{ color: 'rgba(255,255,255,.6)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,.6)')}>
                    {l.label}
                  </a>
                </A>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {/* Search pill — desktop */}
              <A d={300} cls="hidden sm:block">
                <button
                  onClick={() => setSearch(true)}
                  className="glass flex items-center gap-2 text-sm font-medium transition-colors"
                  style={{ borderRadius: 100, padding: '7px 16px', color: 'rgba(255,255,255,.7)', cursor: 'pointer' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,.7)')}>
                  <Search size={14} /> Search
                </button>
              </A>

              {/* Profile circle — desktop */}
              <A d={350} cls="hidden sm:block">
                <a href="#contact"
                  className="glass flex items-center justify-center transition-colors"
                  style={{ width: 36, height: 36, borderRadius: '50%', color: 'rgba(255,255,255,.7)' }}
                  aria-label="Account"
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#fff')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,.7)')}>
                  <User size={15} />
                </a>
              </A>

              {/* Hamburger — mobile */}
              <A d={300} cls="lg:hidden">
                <button
                  onClick={() => setMenu(!menuOpen)}
                  className="glass flex items-center justify-center"
                  style={{ width: 36, height: 36, borderRadius: '50%', color: '#fff', cursor: 'pointer' }}
                  aria-label="Menu">
                  <span className="relative" style={{ width: 16, height: 16 }}>
                    <Menu size={16} style={{
                      position: 'absolute', inset: 0,
                      transition: 'opacity .3s,transform .3s',
                      opacity: menuOpen ? 0 : 1,
                      transform: menuOpen ? 'rotate(90deg) scale(.5)' : 'none',
                    }} />
                    <X size={16} style={{
                      position: 'absolute', inset: 0,
                      transition: 'opacity .3s,transform .3s',
                      opacity: menuOpen ? 1 : 0,
                      transform: menuOpen ? 'none' : 'rotate(-90deg) scale(.5)',
                    }} />
                  </span>
                </button>
              </A>
            </div>
          </div>

          {/* Mobile menu */}
          <div style={{
            maxWidth: '72rem', margin: '8px auto 0',
            background: 'rgba(4,4,10,.97)',
            border: '1px solid rgba(255,255,255,.07)',
            borderRadius: 18, overflow: 'hidden',
            transition: 'max-height .4s ease, opacity .4s ease',
            maxHeight: menuOpen ? 400 : 0,
            opacity: menuOpen ? 1 : 0,
            pointerEvents: menuOpen ? 'auto' : 'none',
          }} className="lg:hidden">
            <div className="flex flex-col p-3 gap-0.5">
              {LINKS.map(l => (
                <a key={l.label} href={l.href} onClick={() => setMenu(false)}
                  className="px-4 py-3 rounded-xl text-sm font-medium transition-colors block"
                  style={{ color: 'rgba(255,255,255,.65)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,.05)'; (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = ''; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,.65)'; }}>
                  {l.label}
                </a>
              ))}
              {/* Search in mobile menu */}
              <div style={{ borderTop: '1px solid rgba(255,255,255,.05)', marginTop: 8, paddingTop: 8 }}>
                <button onClick={() => { setMenu(false); setSearch(true); }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors"
                  style={{ color: 'rgba(255,255,255,.5)', cursor: 'pointer', background: 'transparent', border: 'none' }}>
                  <Search size={14} /> Search programs
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* ─── Hero body — pinned to bottom ─── */}
        <div className="relative z-10 flex-1 flex flex-col justify-end
                        px-4 sm:px-6 md:px-12 pb-10 md:pb-16">
          <div className="flex flex-col md:flex-row items-end gap-8 max-w-6xl mx-auto w-full">

            {/* Left column */}
            <div className="flex-1">
              <A d={260}>
                <p style={{ fontSize: '.72rem', fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,.35)', marginBottom: 16 }}>
                  Enterprise Learning Platform
                </p>
              </A>

              <A d={360}>
                <h1 style={{
                  fontFamily: "'Inter',sans-serif", fontWeight: 700,
                  fontSize: 'clamp(2.8rem,7.5vw,6rem)',
                  letterSpacing: '-.04em', lineHeight: 1.04,
                  color: '#fff', marginBottom: 20,
                }}>
                  Upskill.<br />
                  Scale.<br />
                  <span style={{ color: 'rgba(255,255,255,.38)' }}>Stay Ahead.</span>
                </h1>
              </A>

              <A d={460}>
                <p style={{ color: 'rgba(255,255,255,.5)', fontSize: '1.05rem', lineHeight: 1.78, maxWidth: 480, marginBottom: 28 }}>
                  Accredian partners with top-tier universities worldwide to deliver structured
                  learning programs, live expert mentorship, and analytics dashboards that
                  generate real ROI for your business.
                </p>
              </A>

              {/* ── Big aesthetic email box ── */}
              <A d={540}>
                {done ? (
                  /* ── "We'll be in touch" — Bebas Neue bold ── */
                  <div style={{
                    background: 'rgba(255,255,255,.05)',
                    border: '1px solid rgba(255,255,255,.1)',
                    borderRadius: 20, padding: '28px 32px', maxWidth: 500, marginBottom: 24,
                  }}>
                    <p className="captain" style={{ fontSize: '2.6rem', color: '#fff', lineHeight: 1.1, marginBottom: 8 }}>
                      WE&apos;LL BE<br />IN TOUCH!
                    </p>
                    <p style={{ color: 'rgba(255,255,255,.4)', fontSize: '.83rem', lineHeight: 1.6 }}>
                      Our team will reach out within 4 business hours with a tailored demo.
                    </p>
                  </div>
                ) : (
                  <div style={{
                    background: 'rgba(255,255,255,.04)',
                    border: '1px solid rgba(255,255,255,.1)',
                    borderRadius: 20, padding: '6px 6px 6px 22px',
                    maxWidth: 500, marginBottom: 24,
                    display: 'flex', alignItems: 'center', gap: 10,
                  }}>
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && email.trim() && setDone(true)}
                      placeholder="Enter your work email…"
                      style={{
                        flex: 1, background: 'transparent', border: 'none', outline: 'none',
                        fontSize: '1rem', color: '#fff', caretColor: '#fff', minWidth: 0,
                      }}
                    />
                    <style>{`.hero-email::placeholder{color:rgba(255,255,255,.28)}`}</style>
                    <button
                      onClick={() => email.trim() && setDone(true)}
                      className="btn-solid"
                      style={{ borderRadius: 14, padding: '12px 20px', fontSize: '.85rem', flexShrink: 0 }}>
                      Get Demo <ArrowRight size={14} />
                    </button>
                  </div>
                )}
              </A>

              {/* CTA buttons */}
              <A d={640}>
                <div className="flex flex-wrap gap-3">
                  <a href="#contact" className="btn-solid" style={{ borderRadius: 100, fontSize: '.875rem' }}>
                    <Play size={14} className="fill-black" /> Watch Demo
                  </a>
                  <a href="#platform" className="btn-ghost" style={{ fontSize: '.875rem' }}>
                    Explore Platform
                  </a>
                </div>
              </A>
            </div>

            {/* Right: nav arrows */}
            <div className="flex md:flex-col gap-3 shrink-0">
              <A d={800}>
                <button className="glass flex items-center gap-2 text-white text-sm font-medium
                                   transition-colors hover:bg-white/10"
                  style={{ borderRadius: 100, padding: '11px 22px', cursor: 'pointer', background: 'transparent', border: 'none' }}>
                  <ChevronLeft size={16} /> Prev
                </button>
              </A>
              <A d={880}>
                <button className="glass flex items-center gap-2 text-white text-sm font-medium
                                   transition-colors hover:bg-white/10"
                  style={{ borderRadius: 100, padding: '11px 22px', cursor: 'pointer', background: 'transparent', border: 'none' }}>
                  Next <ChevronRight size={16} />
                </button>
              </A>
            </div>
          </div>
        </div>

      </section>
    </>
  );
}
