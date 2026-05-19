'use client';

import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';

const BANKS = [
  { name: 'Nubank',      icon: '💜', color: '#8A05BE' },
  { name: 'Itaú',       icon: '🟠', color: '#EC7000' },
  { name: 'Bradesco',   icon: '🔴', color: '#CC0000' },
  { name: 'Santander',  icon: '🔴', color: '#EC0000' },
  { name: 'Caixa',      icon: '🔵', color: '#005CA9' },
  { name: 'BB',         icon: '🟡', color: '#F8C200' },
  { name: 'Inter',      icon: '🟠', color: '#FF6600' },
  { name: 'C6 Bank',    icon: '⚫', color: '#242424' },
  { name: 'XP',         icon: '🟢', color: '#00CF7F' },
  { name: 'BTG',        icon: '🔵', color: '#004B87' },
];

export default function OpenFinancePage() {
  const { user } = useAuth();

  const canConnect = user?.plan === 'smart' || user?.plan === 'pro';
  const isUnlimited = user?.plan === 'pro';

  if (!canConnect) {
    return (
      <div style={{ maxWidth: 680 }}>
        <h1 style={{ fontFamily: 'Sora', fontSize: 24, fontWeight: 800, marginBottom: 4 }}>Open Finance</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 32 }}>Conecte suas contas bancárias com segurança</p>
        <div className="glass-card" style={{ padding: '48px 32px', textAlign: 'center', border: '1px solid rgba(0,102,255,0.2)' }}>
          <div style={{ fontSize: 56, marginBottom: 18 }}>🔒</div>
          <h2 style={{ fontFamily: 'Sora', fontSize: 22, fontWeight: 700, marginBottom: 12 }}>Recurso do plano Smart</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.65, maxWidth: 420, margin: '0 auto 28px' }}>
            O Open Finance permite conectar suas contas bancárias e importar transações automaticamente, sem digitar nada manualmente.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 28 }}>
            {['Nubank 💜', 'Itaú 🟠', 'Bradesco 🔴', 'Caixa 🔵', '+6 bancos'].map(b => (
              <span key={b} style={{ padding: '6px 14px', background: 'var(--dark-4)', borderRadius: 999, fontSize: 13, color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>{b}</span>
            ))}
          </div>
          <Link href="/planos" style={{ background: 'linear-gradient(135deg, #1A6FFF, #0047CC)', color: 'white', padding: '14px 32px', borderRadius: 13, textDecoration: 'none', fontFamily: 'Sora', fontWeight: 700, fontSize: 15, display: 'inline-block', boxShadow: '0 8px 24px rgba(0,102,255,0.35)' }}>
            Fazer upgrade — R$ 19,90/mês →
          </Link>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 14 }}>7 dias grátis · Cancele quando quiser</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 760 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: 'Sora', fontSize: 24, fontWeight: 800, marginBottom: 4 }}>Open Finance</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
          {isUnlimited ? 'Conecte quantos bancos quiser' : 'Conecte 1 conta bancária (plano Smart)'}
        </p>
      </div>

      {/* Security badge */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        {['🔒 Criptografia ponta-a-ponta', '📖 Acesso somente leitura', '🏦 Padrão Banco Central (BCB)', '⚡ Sincronização automática'].map(b => (
          <span key={b} style={{ padding: '6px 14px', background: 'rgba(0,200,150,0.08)', border: '1px solid rgba(0,200,150,0.2)', borderRadius: 999, fontSize: 12, color: 'var(--emerald)', fontWeight: 600 }}>{b}</span>
        ))}
      </div>

      {/* Connected accounts */}
      <div className="glass-card" style={{ padding: '22px', marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h2 style={{ fontFamily: 'Sora', fontSize: 15, fontWeight: 700 }}>Contas conectadas</h2>
          {isUnlimited && (
            <span style={{ fontSize: 12, color: 'var(--emerald)', fontWeight: 600 }}>Ilimitado ✓</span>
          )}
        </div>
        <div style={{ padding: '14px 16px', background: 'rgba(0,200,150,0.06)', border: '1px solid rgba(0,200,150,0.2)', borderRadius: 13, display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
          <div style={{ width: 44, height: 44, background: '#8A05BE', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>💜</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'Sora', fontWeight: 600, fontSize: 15 }}>Nubank</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Conta corrente · Conectado há 12 dias</div>
          </div>
          <div style={{ display: 'flex', flex: 'flex-direction', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
            <span style={{ padding: '3px 10px', background: 'rgba(0,200,150,0.15)', color: 'var(--emerald)', borderRadius: 999, fontSize: 11, fontWeight: 700 }}>● ATIVO</span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Última sync: 2h atrás</span>
          </div>
        </div>
        {!isUnlimited && (
          <div style={{ padding: '12px 16px', background: 'rgba(0,102,255,0.06)', border: '1px dashed rgba(0,102,255,0.25)', borderRadius: 13, textAlign: 'center', fontSize: 13, color: 'var(--text-secondary)' }}>
            Limite de 1 conta atingido.{' '}
            <Link href="/planos" style={{ color: 'var(--azure-light)', fontWeight: 600, textDecoration: 'none' }}>Upgrade para Pro</Link>
            {' '}para Open Finance ilimitado.
          </div>
        )}
        {isUnlimited && (
          <button style={{ width: '100%', padding: '13px', borderRadius: 12, border: '1px dashed var(--border)', background: 'transparent', color: 'var(--azure-light)', fontFamily: 'Sora', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>
            + Conectar novo banco
          </button>
        )}
      </div>

      {/* Available banks */}
      <div className="glass-card" style={{ padding: '22px' }}>
        <h2 style={{ fontFamily: 'Sora', fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Bancos disponíveis</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
          {BANKS.map((bank) => (
            <div key={bank.name} style={{ padding: '14px 10px', textAlign: 'center', background: 'var(--dark-4)', borderRadius: 12, border: '1px solid var(--border)', cursor: isUnlimited ? 'pointer' : 'default', opacity: isUnlimited ? 1 : 0.5 }}>
              <div style={{ fontSize: 22, marginBottom: 6 }}>{bank.icon}</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)' }}>{bank.name}</div>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 14, textAlign: 'center' }}>
          Mais bancos sendo adicionados. Padrão Open Finance BCB v3.
        </p>
      </div>
    </div>
  );
}
