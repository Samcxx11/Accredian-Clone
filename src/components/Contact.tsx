'use client';
import { useState } from 'react';
import { useReveal } from '@/hooks/useReveal';

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', company:'', teamSize:'', interest:'', message:'' });
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle');
  const lRef = useReveal();
  const rRef = useReveal();

  const onChange = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) =>
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async () => {
    if (!form.name || !form.email || !form.company) return;
    setStatus('loading');
    try {
      const r = await fetch('/api/leads', {
        method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify(form),
      });
      setStatus(r.ok ? 'success' : 'error');
      if (r.ok) setForm({ name:'', email:'', company:'', teamSize:'', interest:'', message:'' });
    } catch { setStatus('error'); }
  };

  return (
    <section id="contact" className="py-24 gtex" style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">

          {/* Left */}
          <div ref={lRef} className="reveal">
            <span className="slabel">Contact</span>
            <h2 style={{ fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:'clamp(1.9rem,4vw,2.8rem)', letterSpacing:'-.035em', marginBottom:14 }}>
              Let&apos;s talk about your team
            </h2>
            <p style={{ color:'var(--t2)', lineHeight:1.8, marginBottom:32 }}>
              Whether you have 10 people or 10,000 — we&apos;ll help you figure out
              the right programs, the right format, and the right investment.
              No hard sell, no obligation.
            </p>
            {[
              { icon:'⚡', t:'Fast reply',      d:'We respond within 4 business hours, every time.' },
              { icon:'🎯', t:'Tailored demo',   d:'We build a demo around your actual industry and team.' },
              { icon:'💬', t:'Real consultant', d:'You\'ll speak to someone who knows L&D — not a bot.' },
            ].map(item => (
              <div key={item.t} className="flex gap-4 mb-5">
                <div style={{
                  width:40, height:40, borderRadius:10, display:'flex', alignItems:'center',
                  justifyContent:'center', fontSize:'1.1rem', flexShrink:0,
                  background:'rgba(255,255,255,.05)', border:'1px solid rgba(255,255,255,.08)',
                }}>{item.icon}</div>
                <div>
                  <div style={{ fontFamily:'Sora,sans-serif', fontWeight:600, fontSize:'.9rem', marginBottom:3 }}>{item.t}</div>
                  <div style={{ color:'var(--t2)', fontSize:'.82rem', lineHeight:1.6 }}>{item.d}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: form */}
          <div ref={rRef} className="reveal card p-7 md:p-8" style={{ transitionDelay:'100ms' }}>
            {status === 'success' ? (
              <div style={{ textAlign:'center', padding:'40px 0' }}>
                <div style={{ fontSize:'3rem', marginBottom:16 }}>🎉</div>
                <p className="captain" style={{ fontSize:'2.4rem', color:'#fff', marginBottom:8 }}>
                  WE&apos;LL BE IN TOUCH!
                </p>
                <p style={{ color:'var(--t2)', fontSize:'.875rem', lineHeight:1.7 }}>
                  Our team will reach out within 4 business hours with a personalised demo.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <h3 style={{ fontFamily:'Sora,sans-serif', fontWeight:600, fontSize:'1.05rem', marginBottom:4 }}>
                  Book a Free Demo
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input name="name" placeholder="Your name *" value={form.name} onChange={onChange} className="finput" />
                  <input name="email" type="email" placeholder="Work email *" value={form.email} onChange={onChange} className="finput" />
                </div>
                <input name="company" placeholder="Company name *" value={form.company} onChange={onChange} className="finput" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <select name="teamSize" value={form.teamSize} onChange={onChange} className="finput">
                    <option value="">Team size</option>
                    <option>10–50</option><option>50–200</option><option>200–1,000</option><option>1,000+</option>
                  </select>
                  <select name="interest" value={form.interest} onChange={onChange} className="finput">
                    <option value="">Area of interest</option>
                    <option>AI & Machine Learning</option>
                    <option>Data Science</option>
                    <option>Product Management</option>
                    <option>Leadership</option>
                    <option>Cloud & DevOps</option>
                    <option>Custom Program</option>
                  </select>
                </div>
                <textarea
                  name="message" rows={3} placeholder="Anything specific you want us to know? (optional)"
                  value={form.message} onChange={onChange} className="finput" style={{ resize:'none' }}
                />
                <button
                  onClick={submit} disabled={status === 'loading'}
                  className="btn-solid justify-center"
                  style={{ borderRadius:10, padding:'13px', fontSize:'.9rem', opacity:status==='loading'?.6:1 }}>
                  {status === 'loading' ? 'Sending…' : 'Book Free Demo →'}
                </button>
                {status === 'error' && (
                  <p style={{ color:'#f87171', textAlign:'center', fontSize:'.83rem' }}>
                    Something went wrong — please try again.
                  </p>
                )}
                <p style={{ color:'var(--t3)', fontSize:'.72rem', textAlign:'center' }}>
                  No spam. Your information is never shared.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
