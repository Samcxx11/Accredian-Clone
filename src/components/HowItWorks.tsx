'use client';
import { useReveal } from '@/hooks/useReveal';

const steps = [
  {
    num: '01', icon: '🔍',
    title: 'Discovery Workshop',
    desc: 'We run a structured discovery session with your HR and business leaders to map skill gaps, team goals, and the outcomes you need to hit.',
  },
  {
    num: '02', icon: '🏗️',
    title: 'Program Architecture',
    desc: 'Our curriculum designers build a tailored learning journey — selecting the right modules, mentors, and cohort structure to match your timeline.',
  },
  {
    num: '03', icon: '🚀',
    title: 'Launch & Onboarding',
    desc: 'We handle everything: SSO setup, HRMS integration, learner onboarding, and a dedicated account manager from day one.',
  },
  {
    num: '04', icon: '🎯',
    title: 'Live Learning',
    desc: 'Employees learn in structured cohorts with live expert sessions, peer projects, and 1-on-1 mentorship — no self-paced drop-off.',
  },
  {
    num: '05', icon: '📊',
    title: 'Measure & Improve',
    desc: 'Real-time dashboards track progress and ROI. Monthly business reviews surface insights and adapt the program as your team grows.',
  },
];

function Step({ s, last, delay }: { s: typeof steps[0]; last: boolean; delay: number }) {
  const r = useReveal();
  return (
    <div ref={r} className="reveal flex gap-5" style={{ transitionDelay: `${delay}ms`, marginBottom: last ? 0 : 12 }}>
      {/* Number + connector */}
      <div className="flex flex-col items-center" style={{ flexShrink: 0 }}>
        <div style={{
          width: 42, height: 42, borderRadius: 12, display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontFamily: 'Sora,sans-serif', fontWeight: 700,
          fontSize: '.8rem', color: 'rgba(255,255,255,.5)',
          background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.1)',
        }}>{s.num}</div>
        {!last && (
          <div style={{
            width: 1, flex: 1, marginTop: 8, minHeight: 32,
            background: 'linear-gradient(180deg,rgba(255,255,255,.12),transparent)',
          }} />
        )}
      </div>
      {/* Content */}
      <div className="card p-5 flex-1" style={{ marginBottom: last ? 0 : 12 }}>
        <div className="flex items-start gap-3">
          <span style={{ fontSize: '1.3rem', marginTop: 1 }}>{s.icon}</span>
          <div>
            <h3 style={{ fontFamily: 'Sora,sans-serif', fontWeight: 600, fontSize: '.95rem', marginBottom: 6 }}>
              {s.title}
            </h3>
            <p style={{ color: 'var(--t2)', fontSize: '.845rem', lineHeight: 1.75 }}>{s.desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  const h = useReveal();
  return (
    <section id="how-it-works" className="py-24 gtex" style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div ref={h} className="reveal text-center mb-16">
          <span className="slabel">Process</span>
          <h2 style={{ fontFamily: 'Sora,sans-serif', fontWeight: 700, fontSize: 'clamp(1.9rem,4vw,2.8rem)', letterSpacing: '-.035em', marginBottom: 14 }}>
            From onboarding to ROI in 5 steps
          </h2>
          <p style={{ color: 'var(--t2)', maxWidth: 480, margin: '0 auto', lineHeight: 1.8 }}>
            Accredian handles everything — so your L&D team can focus on impact,
            not logistics. Here&apos;s exactly how we work with you.
          </p>
        </div>
        <div className="max-w-2xl mx-auto flex flex-col">
          {steps.map((s, i) => <Step key={s.num} s={s} last={i === steps.length - 1} delay={i * 90} />)}
        </div>
      </div>
    </section>
  );
}
