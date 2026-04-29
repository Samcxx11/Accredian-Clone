'use client';
import { useReveal } from '@/hooks/useReveal';

const programs = [
  {
    icon: '🤖', title: 'AI & Machine Learning',
    tag: 'Most Popular', duration: '6 months', level: 'Intermediate',
    outcomes: ['Build & deploy ML models', 'NLP & computer vision', 'MLOps & production systems'],
  },
  {
    icon: '📈', title: 'Data Science & Analytics',
    tag: 'High Demand', duration: '4 months', level: 'All Levels',
    outcomes: ['Python, SQL & statistics', 'Business intelligence tools', 'Predictive modelling'],
  },
  {
    icon: '🧩', title: 'Product Management',
    tag: 'New Cohort', duration: '5 months', level: 'Mid-Senior',
    outcomes: ['Product strategy & roadmaps', 'OKR frameworks', 'Cross-functional leadership'],
  },
  {
    icon: '🏆', title: 'Leadership & Strategy',
    tag: 'Executive', duration: '3 months', level: 'Senior',
    outcomes: ['Strategic decision-making', 'Change management', 'Executive communication'],
  },
  {
    icon: '☁️', title: 'Cloud & DevOps',
    tag: 'Technical', duration: '4 months', level: 'Technical',
    outcomes: ['AWS, GCP & Azure', 'CI/CD & infrastructure', 'Kubernetes & containers'],
  },
  {
    icon: '💼', title: 'General Management',
    tag: 'Popular', duration: '3 months', level: 'All Levels',
    outcomes: ['Business fundamentals', 'Finance for non-finance', 'Stakeholder management'],
  },
];

function Card({ p, delay }: { p: typeof programs[0]; delay: number }) {
  const r = useReveal();
  return (
    <div ref={r} className="reveal card p-6 flex flex-col" style={{ transitionDelay: `${delay}ms` }}>
      <div className="flex items-start justify-between mb-5">
        <span style={{ fontSize: '1.8rem' }}>{p.icon}</span>
        <span style={{
          fontSize: '.7rem', fontWeight: 700, padding: '3px 10px', borderRadius: 100,
          background: 'rgba(255,255,255,.07)', color: 'rgba(255,255,255,.5)',
          border: '1px solid rgba(255,255,255,.1)',
        }}>{p.tag}</span>
      </div>
      <h3 style={{ fontFamily: 'Sora,sans-serif', fontWeight: 600, fontSize: '1rem', marginBottom: 6 }}>
        {p.title}
      </h3>
      <p style={{ color: 'var(--t3)', fontSize: '.78rem', marginBottom: 14 }}>
        ⏱ {p.duration} &nbsp;·&nbsp; {p.level}
      </p>
      <ul className="flex-1 flex flex-col gap-2 mb-5">
        {p.outcomes.map(o => (
          <li key={o} className="flex items-center gap-2"
            style={{ fontSize: '.85rem', color: 'var(--t2)' }}>
            <span style={{ color: 'rgba(255,255,255,.4)', fontSize: '.7rem' }}>✓</span>
            {o}
          </li>
        ))}
      </ul>
      <a href="#contact" className="btn-ghost text-sm justify-center" style={{ padding: '9px', fontSize: '.83rem' }}>
        Request This Program
      </a>
    </div>
  );
}

export default function Programs() {
  const h = useReveal();
  return (
    <section id="programs" className="py-24" style={{ background: 'var(--bg2)' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div ref={h} className="reveal text-center mb-16">
          <span className="slabel">Programs</span>
          <h2 style={{ fontFamily: 'Sora,sans-serif', fontWeight: 700, fontSize: 'clamp(1.9rem,4vw,2.8rem)', letterSpacing: '-.035em', marginBottom: 14 }}>
            Programs built around real outcomes
          </h2>
          <p style={{ color: 'var(--t2)', maxWidth: 500, margin: '0 auto', lineHeight: 1.8 }}>
            Each program is carefully structured around the skills employers actually value —
            not just certificates. Learners graduate ready to contribute from day one.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {programs.map((p, i) => <Card key={p.title} p={p} delay={i * 70} />)}
        </div>
        <p className="text-center mt-10" style={{ color: 'var(--t3)', fontSize: '.85rem' }}>
          Need something unique?{' '}
          <a href="#contact" style={{ color: 'var(--t2)', textDecoration: 'underline', textUnderlineOffset: 3 }}>
            We design custom programs →
          </a>
        </p>
      </div>
    </section>
  );
}
