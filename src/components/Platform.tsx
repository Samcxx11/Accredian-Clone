'use client';
import { useReveal } from '@/hooks/useReveal';

const features = [
  {
    icon: '🎓', title: 'University-Grade Programs',
    desc: 'Structured learning paths co-designed with global universities — built around real job roles, not just theory. Each program ends with a recognized credential.',
  },
  {
    icon: '📊', title: 'Learning Analytics Dashboard',
    desc: 'Track every learner\'s progress, engagement, and skill growth in real time. HR leaders get monthly impact reports with measurable business outcomes.',
  },
  {
    icon: '🧑‍💻', title: 'Live Expert Mentorship',
    desc: '1-on-1 and group live sessions with 500+ working professionals across Data Science, Product, Cloud, Leadership, and more.',
  },
  {
    icon: '🤝', title: 'Cohort-Based Model',
    desc: 'Learners join structured cohorts for peer accountability and collaboration — driving completion rates above 94%, well above the industry average.',
  },
  {
    icon: '⚙️', title: 'Custom Program Design',
    desc: 'Tell us your team\'s skill gaps and goals. We build a fully tailored curriculum, handle onboarding, SSO integration, and HRMS sync.',
  },
  {
    icon: '🤖', title: 'AI-Personalised Learning',
    desc: 'Smart learning paths adapt to each employee\'s pace, role, and knowledge baseline — keeping engagement high from week one to graduation.',
  },
];

function Card({ f, delay }: { f: typeof features[0]; delay: number }) {
  const r = useReveal();
  return (
    <div ref={r} className="reveal card p-7" style={{ transitionDelay: `${delay}ms` }}>
      <div style={{
        width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontSize: 20, marginBottom: 18,
        background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.08)',
      }}>{f.icon}</div>
      <h3 style={{ fontFamily: 'Sora,sans-serif', fontWeight: 600, fontSize: '1rem', marginBottom: 10, letterSpacing: '-.01em' }}>
        {f.title}
      </h3>
      <p style={{ color: 'var(--t2)', fontSize: '.875rem', lineHeight: 1.75 }}>{f.desc}</p>
    </div>
  );
}

export default function Platform() {
  const h = useReveal();
  return (
    <section id="platform" className="py-24 gtex" style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div ref={h} className="reveal text-center mb-16">
          <span className="slabel">Platform</span>
          <h2 style={{ fontFamily: 'Sora,sans-serif', fontWeight: 700, fontSize: 'clamp(1.9rem,4vw,2.8rem)', letterSpacing: '-.035em', marginBottom: 14 }}>
            Everything L&amp;D teams actually need
          </h2>
          <p style={{ color: 'var(--t2)', maxWidth: 520, margin: '0 auto', lineHeight: 1.8 }}>
            Accredian Enterprise is the end-to-end platform for companies serious about
            building skilled, future-ready teams — from curriculum design through to ROI measurement.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => <Card key={f.title} f={f} delay={i * 80} />)}
        </div>
      </div>
    </section>
  );
}
