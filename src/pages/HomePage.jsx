import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import { List, X, WhatsappLogo, Star, PawPrint, Heartbeat, Eye, Bone, FirstAid, Stethoscope, MapPin, Clock, Phone, GoogleLogo, ArrowRight, Dog } from '@phosphor-icons/react'

const especialidades = [
  { icon: Heartbeat, title: 'Cardiologia', desc: 'Ecocardiografia, eletrocardiografia e tratamento de cardiopatias em cães e gatos.' },
  { icon: FirstAid, title: 'Neurologia', desc: 'Diagnóstico e tratamento de doenças neurológicas com exames de imagem avançados.' },
  { icon: Stethoscope, title: 'Oncologia', desc: 'Diagnóstico precoce, quimioterapia e acompanhamento oncológico veterinário.' },
  { icon: Eye, title: 'Oftalmologia', desc: 'Exames especializados incluindo eletrorretinografia e cirurgias oculares.' },
  { icon: Bone, title: 'Ortopedia', desc: 'Cirurgias ortopédicas, shockwave e reabilitação para mobilidade e qualidade de vida.' },
  { icon: PawPrint, title: 'Odontologia', desc: 'Limpeza, extrações e tratamento periodontal com radiologia digital.' },
]

const reviews = [
  { name: 'Tatiane M.', text: 'Clínica excelente! Atenderam minha gatinha com muito carinho e competência. Equipamentos modernos.', stars: 5 },
  { name: 'Ricardo P.', text: 'O cardiologista da DigitalVet salvou a vida do meu cachorro. Diagnóstico preciso e tratamento eficaz.', stars: 5 },
  { name: 'Fernanda L.', text: 'Melhor clínica veterinária especializada de Floripa. Profissionais incríveis e estrutura completa.', stars: 5 },
  { name: 'Carlos S.', text: 'Excelente centro cirúrgico e equipe dedicada. Meu pet foi muito bem cuidado durante toda a internação.', stars: 5 },
]

function S({ children, id, bg = '#F8FAFB', style = {} }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  return <motion.section ref={ref} id={id} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} style={{ padding: 'clamp(80px, 10vw, 140px) 40px', background: bg, ...style }}>{children}</motion.section>
}

export default function HomePage() {
  const [sc, setSc] = useState(false)
  const [mo, setMo] = useState(false)
  useEffect(() => { const h = () => setSc(window.scrollY > 50); window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h) }, [])

  return (<>
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, padding: sc ? '10px 0' : '18px 0', background: sc ? 'rgba(248,250,251,0.95)' : 'rgba(248,250,251,0.5)', backdropFilter: 'blur(20px)', transition: 'all 0.4s' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#" style={{ fontSize: 22, fontWeight: 700, color: '#1E293B' }}>Digital<span style={{ color: '#0EA5E9' }}>Vet</span></a>
        <div className="nd" style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {['Especialidades', 'Estrutura', 'Avaliações', 'Contato'].map(l => <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: 13, color: '#64748B', fontWeight: 500 }}>{l}</a>)}
          <a href="https://wa.me/5548999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta%20na%20DigitalVet." style={{ padding: '10px 24px', background: '#0EA5E9', color: '#fff', fontSize: 12, fontWeight: 600, borderRadius: 10 }}>Agendar</a>
        </div>
        <button className="mb" onClick={() => setMo(!mo)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer' }}>{mo ? <X size={24} /> : <List size={24} />}</button>
      </div>
      {mo && <div style={{ position: 'fixed', inset: 0, background: 'rgba(248,250,251,0.98)', zIndex: 999, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
        <button onClick={() => setMo(false)} style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', cursor: 'pointer' }}><X size={28} /></button>
        {['Especialidades', 'Estrutura', 'Contato'].map(l => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMo(false)} style={{ fontSize: 24, fontWeight: 600, color: '#1E293B' }}>{l}</a>)}
      </div>}
      <style>{`@media(max-width:768px){.nd{display:none!important}.mb{display:block!important}}`}</style>
    </nav>

    <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'linear-gradient(160deg, #F8FAFB 0%, #E0F2FE 30%, #BAE6FD 60%, #7DD3FC 100%)', padding: '140px 40px 80px', textAlign: 'center', position: 'relative' }}>
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ width: 80, height: 80, borderRadius: 20, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 28, boxShadow: '0 8px 30px rgba(14,165,233,0.15)' }}>
        <PawPrint size={36} weight="duotone" color="#0EA5E9" />
      </motion.div>
      <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 700, color: '#1E293B', lineHeight: 1.1, maxWidth: 700 }}>
        Especialidades<br /><span style={{ color: '#0EA5E9' }}>veterinárias</span> em Floripa
      </motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} style={{ fontSize: 16, color: '#64748B', maxWidth: 500, lineHeight: 1.8, marginTop: 24 }}>
        Centro de Especialidades com cardiologia, neurologia, oncologia, oftalmologia, ortopedia e mais. Membro ABHV. Equipamentos de última geração.
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} style={{ display: 'flex', gap: 14, marginTop: 40, flexWrap: 'wrap', justifyContent: 'center' }}>
        <a href="https://wa.me/5548999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta%20especializada." style={{ padding: '16px 36px', background: '#0EA5E9', color: '#fff', fontSize: 14, fontWeight: 600, borderRadius: 12, display: 'inline-flex', alignItems: 'center', gap: 10 }}><WhatsappLogo size={18} weight="fill" /> Agendar Consulta</a>
        <a href="#especialidades" style={{ padding: '16px 36px', border: '2px solid #0EA5E9', color: '#0EA5E9', fontSize: 14, fontWeight: 600, borderRadius: 12 }}>Ver Especialidades</a>
      </motion.div>
    </section>

    <div style={{ background: '#fff', padding: '32px 40px', borderBottom: '1px solid rgba(0,0,0,0.04)' }}>
      <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', justifyContent: 'center', gap: 48, flexWrap: 'wrap', textAlign: 'center' }}>
        {[{ n: '11', d: 'Especialidades' }, { n: '200+', d: 'Avaliações' }, { n: 'ABHV', d: 'Membro' }, { n: '4.5', d: 'Estrelas' }].map((c, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <p style={{ fontSize: 28, fontWeight: 700, color: '#0EA5E9' }}>{c.n}</p>
            <p style={{ fontSize: 11, color: '#94A3B8', letterSpacing: 1, marginTop: 4 }}>{c.d}</p>
          </motion.div>
        ))}
      </div>
    </div>

    <S id="especialidades" bg="#fff">
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <p style={{ fontSize: 12, letterSpacing: 3, textTransform: 'uppercase', color: '#0EA5E9', marginBottom: 12, textAlign: 'center', fontWeight: 600 }}>Especialidades</p>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#1E293B', marginBottom: 60, textAlign: 'center' }}>Cuidado <span style={{ color: '#0EA5E9' }}>especializado</span></h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
          {especialidades.map((e, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              style={{ padding: 28, background: '#F8FAFB', borderRadius: 12, border: '1px solid rgba(14,165,233,0.06)', transition: 'all 0.3s' }}
              onMouseEnter={e2 => { e2.currentTarget.style.borderColor = 'rgba(14,165,233,0.2)'; e2.currentTarget.style.transform = 'translateY(-4px)' }}
              onMouseLeave={e2 => { e2.currentTarget.style.borderColor = 'rgba(14,165,233,0.06)'; e2.currentTarget.style.transform = 'translateY(0)' }}>
              <e.icon size={28} weight="duotone" color="#0EA5E9" style={{ marginBottom: 14 }} />
              <h3 style={{ fontSize: 18, color: '#1E293B', marginBottom: 8, fontWeight: 600 }}>{e.title}</h3>
              <p style={{ fontSize: 14, color: '#64748B', lineHeight: 1.7 }}>{e.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </S>

    <S id="estrutura" bg="#1E293B">
      <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#F8FAFB', marginBottom: 32 }}>Estrutura <span style={{ color: '#0EA5E9' }}>completa</span></h2>
        <p style={{ color: 'rgba(248,250,251,0.5)', lineHeight: 1.9, maxWidth: 600, margin: '0 auto 48px' }}>
          A DigitalVet é um coworking veterinário — um centro de especialidades que reúne diversos especialistas sob o mesmo teto. Com radiologia digital, ultrassonografia, ecocardiografia, eletrocardiografia, eletrorretinografia e centro cirúrgico completo. Somos membros da Associação Brasileira de Hospitais Veterinários (ABHV).
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
          {['Radiologia Digital', 'Ultrassom', 'Ecocardiografia', 'ECG', 'Centro Cirúrgico', 'Shockwave'].map((t, i) => (
            <span key={i} style={{ padding: '8px 16px', background: 'rgba(14,165,233,0.1)', color: '#0EA5E9', fontSize: 12, fontWeight: 500, borderRadius: 20 }}>{t}</span>
          ))}
        </div>
      </div>
    </S>

    <S id="avaliações" bg="#F8FAFB">
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(14,165,233,0.08)', padding: '8px 20px', borderRadius: 30, marginBottom: 16 }}>
            <GoogleLogo size={16} weight="bold" color="#0EA5E9" /><span style={{ fontSize: 13, fontWeight: 600 }}>4.5 · 200 avaliações</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#1E293B' }}>Donos <span style={{ color: '#0EA5E9' }}>satisfeitos</span></h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 16 }}>
          {reviews.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ padding: 28, background: '#fff', borderRadius: 12 }}>
              <div style={{ display: 'flex', gap: 2, marginBottom: 12 }}>{[...Array(r.stars)].map((_, j) => <Star key={j} size={14} weight="fill" color="#0EA5E9" />)}</div>
              <p style={{ fontSize: 15, color: '#1E293B', lineHeight: 1.7, marginBottom: 14 }}>"{r.text}"</p>
              <p style={{ fontSize: 12, color: '#94A3B8', fontWeight: 500 }}>{r.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </S>

    <S id="contato" bg="#1E293B">
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#F8FAFB', marginBottom: 16 }}>Agende uma <span style={{ color: '#0EA5E9' }}>consulta</span></h2>
        <p style={{ color: 'rgba(248,250,251,0.4)', marginBottom: 40 }}>Seu pet merece o melhor cuidado especializado.</p>
        <a href="https://wa.me/5548999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta%20especializada%20na%20DigitalVet." style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '18px 48px', background: '#0EA5E9', color: '#fff', borderRadius: 12, fontSize: 15, fontWeight: 600 }}><WhatsappLogo size={22} weight="fill" /> Agendar Consulta</a>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32, marginTop: 56, paddingTop: 32, borderTop: '1px solid rgba(248,250,251,0.06)' }}>
          <div><MapPin size={20} weight="light" color="#0EA5E9" style={{ marginBottom: 8 }} /><p style={{ fontSize: 14, color: '#F8FAFB' }}>R. Lauro Linhares, 438</p><p style={{ fontSize: 13, color: 'rgba(248,250,251,0.4)' }}>Loja 08 — Trindade</p></div>
          <div><Clock size={20} weight="light" color="#0EA5E9" style={{ marginBottom: 8 }} /><p style={{ fontSize: 14, color: '#F8FAFB' }}>Seg — Sex</p><p style={{ fontSize: 13, color: 'rgba(248,250,251,0.4)' }}>Com agendamento</p></div>
          <div><Dog size={20} weight="light" color="#0EA5E9" style={{ marginBottom: 8 }} /><p style={{ fontSize: 14, color: '#F8FAFB' }}>Cães, Gatos e Silvestres</p></div>
        </div>
      </div>
    </S>

    <footer style={{ padding: '32px 40px', background: '#0F172A' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <p style={{ fontSize: 18, fontWeight: 700, color: '#F8FAFB' }}>Digital<span style={{ color: '#0EA5E9' }}>Vet</span></p>
        <Link to="/manual-da-marca" style={{ fontSize: 11, color: '#0EA5E9', letterSpacing: 2, textTransform: 'uppercase' }}>Manual da Marca</Link>
      </div>
      <p style={{ maxWidth: 1200, margin: '16px auto 0', fontSize: 11, color: 'rgba(248,250,251,0.2)', textAlign: 'center' }}>DigitalVet — Especialidades Veterinárias — CNPJ 22.157.091/0001-06 — Trindade — Florianópolis/SC</p>
    </footer>

    <motion.a href="https://wa.me/5548999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta%20na%20DigitalVet." target="_blank" rel="noopener" animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 3 }} style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 1000, width: 56, height: 56, borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(37,211,102,0.35)' }}><WhatsappLogo size={28} weight="fill" color="#fff" /></motion.a>
  </>)
}
