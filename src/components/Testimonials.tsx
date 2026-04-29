'use client';
import { useReveal } from '@/hooks/useReveal';

const testimonials = [
  {
    quote: 'We ran a 6-month data science program through Accredian for 80 of our analysts. Completion was 97% and within three months our reporting cycle dropped from 5 days to 1. The ROI paid for the program in 8 weeks.',
    name: 'Shreya Nair', role: 'CHRO', company: 'FinEdge Solutions', initials: 'SN',
  },
  {
    quote: 'What sold us was that Accredian didn\'t pitch a catalogue — they did a proper discovery session, built a curriculum around our actual tech stack, and assigned us mentors with real-world experience. Night and day vs other platforms.',
    name: 'Karan Mehta', role: 'Head of L&D', company: 'Nexova Retail', initials: 'KM',
  },
  {
    quote: 'Our engineers were sceptical at first. By week 3 they were asking when the next cohort was opening. Live mentorship with real practitioners made the difference — not slide decks and quizzes.',
    name: 'Tanvi Sharma', role: 'VP Engineering', company: 'Cloudcraft Systems', initials: 'TS',
  },
];

function Card({ t, delay }: { t: typeof testimonials[0]; delay: number }) {
  const r = useReveal();
  return (
    <div ref={r} className="reveal" style={{
      transitionDelay: `${delay}ms`,
      background: 'rgba(255,255,255,.03)',
      border: '1px solid rgba(255,255,255,.07)',
      borderRadius: 18, padding: '28px', position: 'relative', overflow: 'hidden',
    }}>
      {/* Big quote mark */}
      <span style={{
        position: 'absolute', top: -10, left: 18, fontSize: 100, lineHeight: 1,
        fontFamily: 'Sora,sans-serif', color: 'rgba(255,255,255,.05)', pointerEvents: 'none',
      }}>&ldquo;</span>

      {/* Stars */}
      <div className="flex gap-0.5 mb-4">
        {[...Array(5)].map((_, i) => (
          <span key={i} style={{ color: '#d4d4d4', fontSize: '.8rem' }}>★</span>
        ))}
      </div>

      <p style={{ color: 'var(--t2)', fontSize: '.875rem', lineHeight: 1.8, marginBottom: 20, position: 'relative', zIndex: 1 }}>
        &ldquo;{t.quote}&rdquo;
      </p>

      <div className="flex items-center gap-3">
        <div style={{
          width: 36, height: 36, borderRadius: '50%', display: 'flex',
          alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.12)',
          fontFamily: 'Sora,sans-serif', fontWeight: 700, fontSize: '.75rem', color: '#fff',
        }}>{t.initials}</div>
        <div>
          <div style={{ fontFamily: 'Sora,sans-serif', fontWeight: 600, fontSize: '.875rem' }}>{t.name}</div>
          <div style={{ color: 'var(--t3)', fontSize: '.75rem' }}>{t.role} · {t.company}</div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const h = useReveal();
  return (
    <section id="testimonials" className="py-24" style={{ background: 'var(--bg2)' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div ref={h} className="reveal text-center mb-16">
          <span className="slabel">Testimonials</span>
          <h2 style={{ fontFamily: 'Sora,sans-serif', fontWeight: 700, fontSize: 'clamp(1.9rem,4vw,2.8rem)', letterSpacing: '-.035em', marginBottom: 14 }}>
            Trusted by 500+ companies
          </h2>
          <p style={{ color: 'var(--t2)', maxWidth: 460, margin: '0 auto', lineHeight: 1.8 }}>
            From fast-growing startups to large enterprises — here&apos;s what L&D leaders
            say after running programs with Accredian.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {testimonials.map((t, i) => <Card key={t.name} t={t} delay={i * 100} />)}
        </div>
      </div>
    </section>
  );
}
