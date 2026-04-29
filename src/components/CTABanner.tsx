'use client';
import { useReveal } from '@/hooks/useReveal';

export default function CTABanner() {
  const r = useReveal();
  return (
    <section className="py-20" style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div ref={r} className="reveal"
          style={{
            background: 'rgba(255,255,255,.04)',
            border: '1px solid rgba(255,255,255,.1)',
            borderRadius: 24, padding: 'clamp(40px,6vw,72px) clamp(24px,6vw,80px)',
            textAlign: 'center', position: 'relative', overflow: 'hidden',
          }}>
          {/* Glow */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'radial-gradient(ellipse 70% 55% at 50% -5%, rgba(255,255,255,.06), transparent)',
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <span className="slabel" style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
              Get Started Today
            </span>
            <h2 style={{
              fontFamily: 'Sora,sans-serif', fontWeight: 800,
              fontSize: 'clamp(1.9rem,4.5vw,3.2rem)',
              letterSpacing: '-.04em', marginBottom: 14, color: '#fff',
            }}>
              Ready to invest in your people?
            </h2>
            <p style={{ color: 'var(--t2)', maxWidth: 500, margin: '0 auto 32px', lineHeight: 1.8 }}>
              Talk to an Accredian enterprise consultant. We&apos;ll listen to your goals,
              map your skill gaps, and show you a program built specifically for your team.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="#contact" className="btn-solid" style={{ fontSize: '.9rem', padding: '13px 34px', borderRadius: 100 }}>
                Book a Free Demo
              </a>
              <a href="#programs" className="btn-ghost" style={{ fontSize: '.9rem', padding: '13px 34px' }}>
                Browse Programs
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
