'use client';
import { useReveal } from '@/hooks/useReveal';

const cols = {
  Platform: ['Dashboard', 'Analytics', 'Mentorship', 'Custom Programs', 'Integrations'],
  Programs: ['AI & ML', 'Data Science', 'Product Management', 'Leadership', 'Cloud & DevOps'],
  Company:  ['About Accredian', 'Blog', 'Careers', 'Press', 'Contact'],
  Legal:    ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
};

export default function Footer() {
  const r = useReveal();
  return (
    <footer style={{ background: '#020205', borderTop: '1px solid rgba(255,255,255,.06)' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-14">
        <div ref={r} className="reveal">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-5">
                <div style={{
                  width:30, height:30, borderRadius:7,
                  background:'#fff', display:'flex', alignItems:'center',
                  justifyContent:'center', fontFamily:'Sora,sans-serif',
                  fontWeight:800, fontSize:'.8rem', color:'#000',
                }}>A</div>
                <span style={{ fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:'1rem' }}>
                  Accredian<span style={{ color:'var(--t3)' }}>Enterprise</span>
                </span>
              </div>
              <p style={{ color:'var(--t3)', fontSize:'.82rem', lineHeight:1.8, marginBottom:20 }}>
                India&apos;s leading enterprise learning platform. We help companies upskill their
                teams through structured programs, live mentorship, and data-driven L&D.
              </p>
              <div className="flex gap-2 flex-wrap">
                {['LinkedIn', 'Twitter', 'YouTube'].map(s => (
                  <a key={s} href="#"
                    className="btn-ghost"
                    style={{ padding:'5px 12px', fontSize:'.72rem', borderRadius:8 }}>
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(cols).map(([sec, items]) => (
              <div key={sec}>
                <h4 style={{
                  fontFamily:'Sora,sans-serif', fontWeight:600,
                  fontSize:'.7rem', textTransform:'uppercase', letterSpacing:'.1em',
                  color:'rgba(255,255,255,.3)', marginBottom:16,
                }}>{sec}</h4>
                <ul className="flex flex-col gap-3">
                  {items.map(item => (
                    <li key={item}>
                      <a href="#" className="flink">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-8"
            style={{ borderTop:'1px solid rgba(255,255,255,.05)' }}>
            <p style={{ color:'var(--t3)', fontSize:'.78rem' }}>
              © {new Date().getFullYear()} Accredian Enterprise · Fullstack Education Pvt. Ltd. · Gurugram, India
            </p>
            <p style={{ color:'var(--t3)', fontSize:'.78rem' }}>
              500+ enterprises &nbsp;·&nbsp; 200+ programs &nbsp;·&nbsp; 94% avg. completion
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
