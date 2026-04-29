'use client';
import { useReveal } from '@/hooks/useReveal';

const partners = [
  'IIT Delhi','IIT Bombay','IIT Madras','IIM Ahmedabad',
  'IIM Bangalore','IIM Calcutta','SP Jain','XLRI',
  'ISB Hyderabad','IIT Roorkee','NUS Singapore','Imperial College',
];
const doubled = [...partners, ...partners];

export default function Partners() {
  const ref = useReveal();
  return (
    <section id="partners" style={{ background:'var(--navy-mid)' }} className="py-14">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6 lg:px-10 mb-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color:'var(--text-3)' }}>
          Programs co-designed with world-class institutions
        </p>
      </div>
      <div className="marquee-wrap">
        <div className="marquee-track">
          {doubled.map((p, i) => <div key={i} className="uni-chip">{p}</div>)}
        </div>
      </div>
    </section>
  );
}
