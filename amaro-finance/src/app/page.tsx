'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const plans = [
  {
    id: 'free', name: 'Grátis', price: null, badge: null, color: '#8896B3',
    features: [
      'Controle manual de gastos',
      'Análise setorial básica (5 categorias)',
      '10 consultas IA/mês',
      'Relatórios mensais',
      'Sem Open Finance',
    ],
    cta: 'Começar grátis', href: '/cadastro',
  },
  {
    id: 'smart', name: 'Smart', price: 19.90, badge: 'MAIS POPULAR', color: '#0066FF',
    features: [
      '1 conta Open Finance conectada',
      'Consultas IA ilimitadas',
      'Análise setorial avançada (todas as categorias)',
      'Categorias personalizadas',
      'Planos de controle de gastos com IA',
      'Alertas de gastos inteligentes',
    ],
    cta: 'Assinar Smart', href: '/cadastro?plan=smart',
  },
  {
    id: 'pro', name: 'Pro', price: 34.90, badge: 'ACESSO COMPLETO', color: '#00C896',
    features: [
      'Open Finance ilimitado',
      'Consultas IA ilimitadas',
      'Análise setorial completa + personalizada',
      'Análise de investimentos (ações, FIIs, renda fixa)',
      'Score de investimento detalhado',
      'Simulador de crescimento patrimonial',
      'Exportação de relatórios PDF',
    ],
    cta: 'Assinar Pro', href: '/cadastro?plan=pro',
  },
];

const sectors = [
  { name: 'Alimentação', icon: '🍽️', color: '#FF6B6B' },
  { name: 'Transporte',  icon: '🚗', color: '#4ECDC4' },
  { name: 'Moradia',     icon: '🏠', color: '#45B7D1' },
  { name: 'Saúde',       icon: '❤️', color: '#96CEB4' },
  { name: 'Educação',    icon: '📚', color: '#FFEAA7' },
  { name: 'Lazer',       icon: '🎮', color: '#DDA0DD' },
  { name: 'Vestuário',   icon: '👕', color: '#98D8C8' },
  { name: '+ Personalizar', icon: '➕', color: '#0066FF' },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('gastos');

  return (
    <div className="mesh-bg" style={{ minHeight: '100vh' }}>
      {/* NAV */}
      <nav style={{
        background: 'rgba(8,12,24,0.88)',
        backdropFilter: 'blur(24px)',
        borderBottom: '1px solid var(--border)',
        position: 'sticky', top: 0, zIndex: 50,
        padding: '0 24px',
      }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 66 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #0066FF, #00C896)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 3 }}>
              <Image src="/logo.svg" alt="Logo" width={28} height={28} />
            </div>
            <span style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 19, color: 'var(--text-primary)' }}>
              Amaro <span className="gradient-text">Finance</span>
            </span>
          </div>
          <div className="nav-desktop" style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            <Link href="#features" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>Funcionalidades</Link>
            <Link href="#planos"   style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>Planos</Link>
            <Link href="/login"    style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>Entrar</Link>
            <Link href="/cadastro" style={{ background: 'linear-gradient(135deg, #1A6FFF, #0047CC)', color: 'white', padding: '9px 22px', borderRadius: 11, textDecoration: 'none', fontSize: 14, fontWeight: 700, fontFamily: 'Sora', boxShadow: '0 4px 16px rgba(0,102,255,0.3)' }}>
              Começar grátis
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '90px 24px 70px' }}>
        <div style={{ textAlign: 'center', maxWidth: 800, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(0,102,255,0.1)', border: '1px solid rgba(0,102,255,0.25)', borderRadius: 999, padding: '6px 16px', marginBottom: 30 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#00C896', display: 'inline-block' }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--azure-light)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>Open Finance + IA Financeira Pessoal</span>
          </div>
          <h1 className="hero-title" style={{ fontFamily: 'Sora', fontSize: 62, fontWeight: 800, lineHeight: 1.08, marginBottom: 24, color: 'var(--text-primary)' }}>
            Sua vida financeira,{' '}<span className="gradient-text">inteligente</span>{' '}de verdade
          </h1>
          <p style={{ fontSize: 19, color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 46, fontWeight: 300, maxWidth: 620, margin: '0 auto 46px' }}>
            Controle de gastos por setor, análise de investimentos com IA e planos personalizados para crescimento patrimonial.
          </p>
          <div className="hero-btns" style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/cadastro" style={{ background: 'linear-gradient(135deg, #1A6FFF, #0047CC)', color: 'white', padding: '16px 38px', borderRadius: 14, textDecoration: 'none', fontSize: 16, fontWeight: 700, fontFamily: 'Sora', boxShadow: '0 10px 36px rgba(0,102,255,0.38)' }}>
              Começar grátis agora →
            </Link>
            <Link href="#planos" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)', padding: '16px 38px', borderRadius: 14, textDecoration: 'none', fontSize: 16, fontWeight: 600, fontFamily: 'Sora', border: '1px solid var(--border)' }}>
              Ver planos
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px 80px' }}>
        <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {[
            { value: 'R$ 0',  label: 'Para começar',        sub: 'Plano grátis' },
            { value: '8+',    label: 'Setores analisados',   sub: '+ categorias próprias' },
            { value: 'BCB',   label: 'Open Finance oficial',  sub: 'Banco Central do Brasil' },
            { value: 'IA',    label: 'Consultora 24/7',      sub: 'Análise personalizada' },
          ].map((stat, i) => (
            <div key={i} className="glass-card" style={{ padding: '24px 20px', textAlign: 'center' }}>
              <div style={{ fontFamily: 'Sora', fontSize: 32, fontWeight: 800, marginBottom: 5 }} className="gradient-text">{stat.value}</div>
              <div style={{ fontFamily: 'Sora', fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 3 }}>{stat.label}</div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{ maxWidth: 1180, margin: '0 auto', padding: '20px 24px 90px' }}>
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <h2 style={{ fontFamily: 'Sora', fontSize: 40, fontWeight: 800, marginBottom: 14 }}>
            O que o <span className="gradient-text">Amaro Finance</span> faz
          </h2>
          <p style={{ fontSize: 17, color: 'var(--text-secondary)', maxWidth: 520, margin: '0 auto' }}>
            Muito além de um app de controle. É seu consultor financeiro pessoal digital.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 44, flexWrap: 'wrap' }}>
          {[
            { id: 'gastos', label: '📊 Controle de Gastos' },
            { id: 'ia',     label: '🤖 IA Conselheira' },
            { id: 'invest', label: '📈 Análise de Investimentos' },
          ].map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: '11px 26px', borderRadius: 13, fontFamily: 'Sora', fontWeight: 600, fontSize: 14, cursor: 'pointer', border: 'none', transition: 'all 0.22s',
              background: activeTab === tab.id ? 'linear-gradient(135deg, #1A6FFF, #0047CC)' : 'var(--surface)',
              color: activeTab === tab.id ? 'white' : 'var(--text-secondary)',
              boxShadow: activeTab === tab.id ? '0 6px 20px rgba(0,102,255,0.35)' : 'none',
            }}>{tab.label}</button>
          ))}
        </div>

        {activeTab === 'gastos' && (
          <div className="feature-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, alignItems: 'center' }}>
            <div>
              <h3 style={{ fontFamily: 'Sora', fontSize: 28, fontWeight: 700, marginBottom: 14 }}>Análise setorial<br />de verdade</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 24, fontSize: 15 }}>
                Divide seus gastos automaticamente em categorias. Veja exatamente onde seu dinheiro vai — e adicione as suas próprias categorias.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {sectors.map((s) => (
                  <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px', background: 'var(--surface)', borderRadius: 11, border: '1px solid var(--border)' }}>
                    <span style={{ fontSize: 18 }}>{s.icon}</span>
                    <span style={{ fontSize: 13, fontWeight: 500, color: s.name.includes('+') ? 'var(--azure-light)' : 'var(--text-primary)' }}>{s.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-card glow-azure" style={{ padding: 28 }}>
              <div style={{ marginBottom: 18, fontFamily: 'Sora', fontWeight: 600, fontSize: 15 }}>Maio 2026 — Visão Setorial</div>
              {[
                { cat: '🍽️ Alimentação', pct: 32, val: 'R$ 1.280', color: '#FF6B6B' },
                { cat: '🏠 Moradia',      pct: 28, val: 'R$ 1.120', color: '#45B7D1' },
                { cat: '🚗 Transporte',   pct: 18, val: 'R$ 720',   color: '#4ECDC4' },
                { cat: '🎮 Lazer',        pct: 12, val: 'R$ 480',   color: '#DDA0DD' },
                { cat: '📚 Educação',     pct: 10, val: 'R$ 400',   color: '#FFEAA7' },
              ].map((item) => (
                <div key={item.cat} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                    <span style={{ color: 'var(--text-primary)' }}>{item.cat}</span>
                    <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{item.val}</span>
                  </div>
                  <div style={{ height: 6, borderRadius: 3, background: 'var(--dark-4)' }}>
                    <div style={{ height: '100%', width: `${item.pct}%`, borderRadius: 3, background: item.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'ia' && (
          <div className="feature-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, alignItems: 'center' }}>
            <div className="glass-card glow-emerald" style={{ padding: 28 }}>
              <div style={{ marginBottom: 18, display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #0066FF, #00C896)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15 }}>🤖</div>
                <span style={{ fontFamily: 'Sora', fontWeight: 600, fontSize: 14 }}>Amaro AI</span>
              </div>
              {[
                { from: 'user', msg: 'Gastei muito esse mês. O que devo cortar?' },
                { from: 'ai',   msg: 'Analisei seus gastos de abril. Você gastou R$ 480 em lazer (+40% vs mês anterior). Sugiro reduzir para R$ 300. Isso te dá R$ 180 extras para o fundo de emergência.' },
                { from: 'user', msg: 'E minha meta de casa própria?' },
                { from: 'ai',   msg: 'Com sua renda atual e os cortes sugeridos, você acumulará R$ 2.100/mês. Em 8 anos terá ~R$ 202k — base sólida para entrada de imóvel.' },
              ].map((m, i) => (
                <div key={i} style={{ marginBottom: 10, display: 'flex', justifyContent: m.from === 'user' ? 'flex-end' : 'flex-start' }}>
                  <div style={{ maxWidth: '82%', padding: '10px 14px', borderRadius: 12, fontSize: 13, lineHeight: 1.5, background: m.from === 'user' ? 'linear-gradient(135deg, var(--azure), var(--azure-dark))' : 'var(--dark-4)', color: 'var(--text-primary)' }}>
                    {m.msg}
                  </div>
                </div>
              ))}
            </div>
            <div>
              <h3 style={{ fontFamily: 'Sora', fontSize: 28, fontWeight: 700, marginBottom: 14 }}>IA que realmente<br />conhece você</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 22, fontSize: 15 }}>
                A Amaro AI analisa seu histórico completo e cria planos personalizados de crescimento patrimonial e metas de vida.
              </p>
              {['Planos de corte de gastos personalizados', 'Simulação de crescimento patrimonial', 'Alertas inteligentes em tempo real', 'Análise comparativa por perfil de renda'].map((feat) => (
                <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'rgba(0,200,150,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: 'var(--emerald)', flexShrink: 0 }}>✓</div>
                  <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'invest' && (
          <div className="feature-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, alignItems: 'center' }}>
            <div>
              <h3 style={{ fontFamily: 'Sora', fontSize: 28, fontWeight: 700, marginBottom: 14 }}>Análise, não<br />recomendação</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 18, fontSize: 15 }}>
                Analisamos ações, FIIs e renda fixa com dados reais. Score transparente com critérios claros — você decide.
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['Ações', 'FIIs', 'Renda Fixa Pré', 'Renda Fixa Pós'].map((t) => (
                  <span key={t} className="badge badge-azure">{t}</span>
                ))}
              </div>
            </div>
            <div className="glass-card" style={{ padding: 26 }}>
              <div style={{ fontFamily: 'Sora', fontWeight: 600, marginBottom: 18, fontSize: 14 }}>Análise — MXRF11</div>
              {[
                { label: 'Score Geral',   value: '78/100', color: '#00C896' },
                { label: 'DY anualizado', value: '11.4%',  color: '#F5B800' },
                { label: 'P/VP',          value: '0.94',   color: '#45B7D1' },
                { label: 'Liquidez',      value: 'Alta',   color: '#00C896' },
                { label: 'Risco',         value: 'Médio',  color: '#FF9A3C' },
              ].map((item) => (
                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{item.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: item.color }}>{item.value}</span>
                </div>
              ))}
              <div style={{ marginTop: 14, padding: 13, background: 'rgba(0,200,150,0.08)', borderRadius: 10, border: '1px solid rgba(0,200,150,0.18)' }}>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <span style={{ color: 'var(--emerald)', fontWeight: 600 }}>Análise Amaro:</span> Fundo com histórico consistente. Atenção: taxa de inadimplência levemente acima da média (2.1%).
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* PLANS */}
      <section id="planos" style={{ maxWidth: 1180, margin: '0 auto', padding: '20px 24px 100px' }}>
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <h2 style={{ fontFamily: 'Sora', fontSize: 40, fontWeight: 800, marginBottom: 14 }}>
            Planos para cada <span className="gradient-text">momento</span>
          </h2>
          <p style={{ fontSize: 17, color: 'var(--text-secondary)' }}>Comece grátis. Evolua quando quiser.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22, maxWidth: 900, margin: '0 auto' }} className="plans-grid">
          {plans.map((plan) => (
            <div key={plan.id} className="glass-card" style={{
              padding: '32px 26px', position: 'relative',
              border: plan.id === 'smart' ? `1.5px solid ${plan.color}` : plan.id === 'pro' ? `1.5px solid ${plan.color}` : '1px solid var(--border)',
              boxShadow: plan.id === 'smart' ? `0 0 50px rgba(0,102,255,0.22)` : plan.id === 'pro' ? `0 0 50px rgba(0,200,150,0.18)` : 'none',
            }}>
              {plan.badge && (
                <div style={{
                  position: 'absolute', top: -13, left: '50%', transform: 'translateX(-50%)',
                  background: plan.id === 'smart' ? 'linear-gradient(135deg, #1A6FFF, #0047CC)' : 'linear-gradient(135deg, #00C896CC, #00C896)',
                  color: plan.id === 'pro' ? '#000' : 'white',
                  padding: '4px 16px', borderRadius: 999, fontSize: 10, fontWeight: 700,
                  fontFamily: 'Sora', letterSpacing: '0.08em', whiteSpace: 'nowrap',
                }}>
                  {plan.badge}
                </div>
              )}
              <div style={{ fontFamily: 'Sora', fontSize: 20, fontWeight: 700, marginBottom: 8, color: plan.id === 'pro' ? 'var(--emerald)' : 'var(--text-primary)' }}>
                {plan.name}
              </div>
              <div style={{ marginBottom: 28 }}>
                {plan.price === null ? (
                  <span style={{ fontFamily: 'Sora', fontSize: 34, fontWeight: 800, color: plan.color }}>Grátis</span>
                ) : (
                  <span>
                    <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>R$ </span>
                    <span style={{ fontFamily: 'Sora', fontSize: 38, fontWeight: 800, color: plan.color }}>{plan.price.toFixed(2).replace('.', ',')}</span>
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>/mês</span>
                  </span>
                )}
              </div>
              <div style={{ marginBottom: 28 }}>
                {plan.features.map((feat) => (
                  <div key={feat} style={{ display: 'flex', alignItems: 'flex-start', gap: 9, marginBottom: 10 }}>
                    <span style={{ color: plan.color, fontSize: 13, marginTop: 1, flexShrink: 0 }}>✓</span>
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.4 }}>{feat}</span>
                  </div>
                ))}
              </div>
              <Link href={plan.href} style={{
                display: 'block', textAlign: 'center', padding: '13px 20px',
                borderRadius: 12, textDecoration: 'none', fontFamily: 'Sora', fontWeight: 700, fontSize: 14,
                background: plan.id === 'smart'
                  ? 'linear-gradient(135deg, #1A6FFF, #0047CC)'
                  : plan.id === 'pro'
                  ? 'linear-gradient(135deg, #00C896CC, #00C896)'
                  : 'var(--surface-2)',
                color: plan.id === 'pro' ? '#000' : 'white',
                border: plan.id === 'free' ? '1px solid var(--border)' : 'none',
                boxShadow: plan.id === 'smart' ? '0 6px 20px rgba(0,102,255,0.3)' : plan.id === 'pro' ? '0 6px 20px rgba(0,200,150,0.3)' : 'none',
              }}>
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
        {/* Pro note */}
        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: 'var(--text-muted)' }}>
          * O plano Pro inclui acesso completo a todos os recursos — para um único CPF.
        </p>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '36px 24px', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: 'linear-gradient(135deg, #0066FF, #00C896)', padding: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Image src="/logo.svg" alt="Logo" width={22} height={22} />
          </div>
          <span style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 16 }}>Amaro <span className="gradient-text">Finance</span></span>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 6 }}>Gestão financeira inteligente para pessoas físicas</p>
        <p style={{ color: 'var(--text-muted)', fontSize: 12 }}>© 2026 Amaro Finance · As análises de investimentos são informativas e não constituem recomendação de investimento.</p>
      </footer>
    </div>
  );
}
