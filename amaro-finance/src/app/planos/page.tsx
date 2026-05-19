'use client';

import Link from 'next/link';
import Image from 'next/image';

const plans = [
  {
    id: 'free',
    name: 'Grátis',
    price: null,
    color: '#8896B3',
    badge: null,
    features: [
      { text: 'Controle manual de gastos', ok: true },
      { text: 'Análise setorial básica (5 categorias)', ok: true },
      { text: '10 consultas IA/mês', ok: true },
      { text: 'Relatórios mensais', ok: true },
      { text: 'Open Finance', ok: false },
      { text: 'Categorias personalizadas', ok: false },
      { text: 'Análise de investimentos', ok: false },
    ],
    cta: 'Começar grátis',
    href: '/cadastro',
  },
  {
    id: 'smart',
    name: 'Smart',
    price: 19.90,
    color: '#0066FF',
    badge: 'MAIS POPULAR',
    features: [
      { text: 'Tudo do Grátis', ok: true },
      { text: '1 conta Open Finance conectada', ok: true },
      { text: 'Consultas IA ilimitadas', ok: true },
      { text: 'Análise setorial avançada', ok: true },
      { text: 'Categorias personalizadas', ok: true },
      { text: 'Planos de controle de gastos com IA', ok: true },
      { text: 'Alertas inteligentes de gastos', ok: true },
    ],
    cta: 'Assinar Smart',
    href: '/cadastro?plan=smart',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 34.90,
    color: '#00C896',
    badge: 'ACESSO COMPLETO',
    features: [
      { text: 'Tudo do Smart', ok: true },
      { text: 'Open Finance ilimitado', ok: true },
      { text: 'Análise completa de investimentos', ok: true },
      { text: 'Score de investimento detalhado', ok: true },
      { text: 'Simulador de crescimento patrimonial', ok: true },
      { text: 'Exportação de relatórios PDF', ok: true },
      { text: 'Suporte prioritário', ok: true },
    ],
    cta: 'Assinar Pro',
    href: '/cadastro?plan=pro',
    note: '1 CPF por conta',
  },
];

const FAQ = [
  { q: 'Posso cancelar a qualquer momento?', a: 'Sim. Não há fidelidade. Você cancela quando quiser pelo próprio app, sem multa.' },
  { q: 'Open Finance é seguro?', a: 'Sim. Usamos o padrão oficial do Banco Central do Brasil. Acesso somente leitura — ninguém move dinheiro pela plataforma.' },
  { q: 'As análises de investimento são recomendações?', a: 'Não. São análises informativas com score transparente para você tomar sua própria decisão com mais embasamento.' },
  { q: 'O plano Pro serve para família?', a: 'O plano Pro é para um único CPF. Cada membro da família pode ter sua própria conta individualmente.' },
  { q: 'Posso mudar de plano depois?', a: 'Sim, a qualquer momento. Upgrade ou downgrade sem burocracia, direto nas configurações.' },
];

export default function PlanosPage() {
  return (
    <div className="mesh-bg" style={{ minHeight: '100vh' }}>
      {/* Nav */}
      <nav style={{ background: 'rgba(8,12,24,0.88)', backdropFilter: 'blur(24px)', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, zIndex: 50, padding: '0 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 66 }}>
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg, #0066FF, #00C896)', padding: 3, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Image src="/logo.svg" alt="Logo" width={26} height={26} />
            </div>
            <span style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 18, color: 'var(--text-primary)' }}>
              Amaro <span className="gradient-text">Finance</span>
            </span>
          </Link>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <Link href="/login" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: 14 }}>Entrar</Link>
            <Link href="/cadastro" style={{ background: 'linear-gradient(135deg, #1A6FFF, #0047CC)', color: 'white', padding: '9px 20px', borderRadius: 11, textDecoration: 'none', fontSize: 14, fontWeight: 700, fontFamily: 'Sora' }}>
              Começar grátis
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div style={{ textAlign: 'center', padding: '70px 24px 56px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(0,200,150,0.1)', border: '1px solid rgba(0,200,150,0.25)', borderRadius: 999, padding: '6px 16px', marginBottom: 22 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--emerald)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>Simples e transparente</span>
        </div>
        <h1 style={{ fontFamily: 'Sora', fontSize: 48, fontWeight: 800, marginBottom: 14 }}>
          Planos para cada <span className="gradient-text">momento</span>
        </h1>
        <p style={{ fontSize: 18, color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto' }}>
          Comece grátis, sem cartão de crédito. Faça upgrade quando fizer sentido para você.
        </p>
      </div>

      {/* Plans */}
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 24px 80px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }} className="plans-grid">
        {plans.map((plan) => (
          <div key={plan.id} style={{
            background: 'var(--surface)', border: plan.id === 'free' ? '1px solid var(--border)' : `1.5px solid ${plan.color}40`,
            borderRadius: 24, padding: '32px 26px', position: 'relative',
            boxShadow: plan.id === 'smart' ? '0 0 60px rgba(0,102,255,0.2)' : plan.id === 'pro' ? '0 0 60px rgba(0,200,150,0.15)' : 'none',
          }}>
            {plan.badge && (
              <div style={{
                position: 'absolute', top: -13, left: '50%', transform: 'translateX(-50%)',
                background: plan.id === 'smart' ? 'linear-gradient(135deg, #1A6FFF, #0047CC)' : 'linear-gradient(135deg, #00C896, #009E78)',
                color: 'white', padding: '4px 18px', borderRadius: 999,
                fontSize: 10, fontWeight: 700, fontFamily: 'Sora', letterSpacing: '0.08em', whiteSpace: 'nowrap',
              }}>
                {plan.badge}
              </div>
            )}

            {/* Name */}
            <div style={{ fontFamily: 'Sora', fontSize: 20, fontWeight: 700, marginBottom: 6, color: plan.id === 'pro' ? 'var(--emerald)' : plan.id === 'smart' ? 'var(--azure-light)' : 'var(--text-secondary)' }}>
              {plan.name}
            </div>

            {/* Price */}
            <div style={{ marginBottom: 28 }}>
              {plan.price === null ? (
                <div>
                  <span style={{ fontFamily: 'Sora', fontSize: 42, fontWeight: 800, color: '#8896B3' }}>Grátis</span>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>para sempre</div>
                </div>
              ) : (
                <div>
                  <div>
                    <span style={{ fontSize: 16, color: 'var(--text-secondary)', verticalAlign: 'top', marginTop: 8, display: 'inline-block' }}>R$</span>
                    <span style={{ fontFamily: 'Sora', fontSize: 48, fontWeight: 800, color: plan.color, lineHeight: 1 }}>
                      {String(plan.price.toFixed(2)).split('.')[0]}
                    </span>
                    <span style={{ fontFamily: 'Sora', fontSize: 22, fontWeight: 700, color: plan.color }}>
                      ,{String(plan.price.toFixed(2)).split('.')[1]}
                    </span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>por mês</div>
                </div>
              )}
            </div>

            {/* CTA */}
            <Link href={plan.href} style={{
              display: 'block', textAlign: 'center', padding: '14px',
              borderRadius: 13, textDecoration: 'none', fontFamily: 'Sora', fontWeight: 700, fontSize: 15,
              marginBottom: 26,
              background: plan.id === 'smart'
                ? 'linear-gradient(135deg, #1A6FFF, #0047CC)'
                : plan.id === 'pro'
                ? 'linear-gradient(135deg, #00C896, #009E78)'
                : 'var(--dark-4)',
              color: 'white',
              border: plan.id === 'free' ? '1px solid var(--border)' : 'none',
              boxShadow: plan.id === 'smart' ? '0 8px 24px rgba(0,102,255,0.35)' : plan.id === 'pro' ? '0 8px 24px rgba(0,200,150,0.3)' : 'none',
            }}>
              {plan.cta}
            </Link>

            {/* Divider */}
            <div style={{ height: 1, background: 'var(--border)', marginBottom: 22 }} />

            {/* Features */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
              {plan.features.map((feat) => (
                <div key={feat.text} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <span style={{ fontSize: 13, flexShrink: 0, marginTop: 1, color: feat.ok ? plan.id === 'free' ? '#8896B3' : plan.color : 'var(--text-muted)' }}>
                    {feat.ok ? '✓' : '✗'}
                  </span>
                  <span style={{ fontSize: 13, color: feat.ok ? 'var(--text-secondary)' : 'var(--text-muted)', lineHeight: 1.4 }}>
                    {feat.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Pro note */}
            {'note' in plan && plan.note && (
              <div style={{ marginTop: 18, padding: '9px 12px', background: 'rgba(0,200,150,0.08)', borderRadius: 10, border: '1px solid rgba(0,200,150,0.18)', fontSize: 12, color: 'var(--emerald)', textAlign: 'center', fontWeight: 600 }}>
                👤 {plan.note}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Comparison table */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 24px 80px' }}>
        <h2 style={{ fontFamily: 'Sora', fontSize: 28, fontWeight: 800, textAlign: 'center', marginBottom: 32 }}>
          Comparativo completo
        </h2>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--dark-3)' }}>
                <th style={{ padding: '14px 20px', textAlign: 'left', fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600 }}>Recurso</th>
                {['Grátis', 'Smart', 'Pro'].map((p) => (
                  <th key={p} style={{ padding: '14px 16px', textAlign: 'center', fontSize: 13, fontFamily: 'Sora', fontWeight: 700, color: p === 'Smart' ? 'var(--azure-light)' : p === 'Pro' ? 'var(--emerald)' : 'var(--text-secondary)' }}>{p}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { label: 'Controle de gastos manual',    free: '✓', smart: '✓', pro: '✓' },
                { label: 'Categorias padrão',            free: '5', smart: 'Todas', pro: 'Todas' },
                { label: 'Categorias personalizadas',    free: '✗', smart: '✓', pro: '✓' },
                { label: 'Consultas IA',                 free: '10/mês', smart: 'Ilimitadas', pro: 'Ilimitadas' },
                { label: 'Análise setorial',             free: 'Básica', smart: 'Avançada', pro: 'Completa' },
                { label: 'Open Finance',                 free: '✗', smart: '1 conta', pro: 'Ilimitado' },
                { label: 'Alertas inteligentes',         free: '✗', smart: '✓', pro: '✓' },
                { label: 'Análise de investimentos',     free: '✗', smart: '✗', pro: '✓' },
                { label: 'Score de investimento',        free: '✗', smart: '✗', pro: '✓' },
                { label: 'Simulador patrimonial',        free: '✗', smart: '✗', pro: '✓' },
                { label: 'Exportação PDF',               free: '✗', smart: '✗', pro: '✓' },
                { label: 'Suporte prioritário',          free: '✗', smart: '✗', pro: '✓' },
              ].map((row, i) => (
                <tr key={row.label} style={{ borderTop: '1px solid var(--border)', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
                  <td style={{ padding: '12px 20px', fontSize: 13, color: 'var(--text-secondary)' }}>{row.label}</td>
                  {[row.free, row.smart, row.pro].map((val, j) => (
                    <td key={j} style={{ padding: '12px 16px', textAlign: 'center', fontSize: 13, fontWeight: val === '✓' || val === 'Ilimitadas' || val === 'Ilimitado' ? 600 : 400, color: val === '✗' ? 'var(--text-muted)' : val === '✓' ? (j === 1 ? 'var(--azure-light)' : 'var(--emerald)') : 'var(--text-primary)' }}>
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ */}
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '0 24px 100px' }}>
        <h2 style={{ fontFamily: 'Sora', fontSize: 28, fontWeight: 800, textAlign: 'center', marginBottom: 36 }}>
          Perguntas frequentes
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {FAQ.map((item) => (
            <div key={item.q} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '20px 22px' }}>
              <div style={{ fontFamily: 'Sora', fontWeight: 600, fontSize: 15, marginBottom: 8, color: 'var(--text-primary)' }}>{item.q}</div>
              <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.a}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '30px 24px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: 12 }}>© 2026 Amaro Finance · As análises de investimentos são informativas e não constituem recomendação de investimento.</p>
      </footer>
    </div>
  );
}
