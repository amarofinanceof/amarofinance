'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getUserTransactions, buildSectorAnalysis, getUserCustomCategories } from '@/lib/firestore';
import { Transaction, CustomCategory } from '@/types';
import Link from 'next/link';

const IDEAL_PCT: Record<string, number> = {
  moradia: 30, alimentacao: 25, transporte: 10, saude: 10,
  educacao: 5, lazer: 10, vestuario: 5, investimentos: 5, outros: 0,
};

const fmtBRL = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

export default function SetorialPage() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [customCats, setCustomCats]     = useState<CustomCategory[]>([]);
  const [loading, setLoading]           = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const [txs, cats] = await Promise.all([
        getUserTransactions(user.uid),
        getUserCustomCategories(user.uid),
      ]);
      setTransactions(txs);
      setCustomCats(cats);
      setLoading(false);
    })();
  }, [user]);

  const sectors = buildSectorAnalysis(transactions, customCats);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const totalIncome  = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);

  const alerts = sectors.filter(s => {
    const ideal = IDEAL_PCT[s.category];
    return ideal !== undefined && s.percentage > ideal + 5;
  });

  return (
    <div style={{ maxWidth: 900 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: 'Sora', fontSize: 24, fontWeight: 800, marginBottom: 4 }}>Análise Setorial</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Visualize e compare seus gastos por categoria</p>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }} className="grid-3-cols">
        {[
          { label: 'Total de gastos',  value: fmtBRL(totalExpense), color: '#FF6B6B',       icon: '📤' },
          { label: 'Total de receitas',value: fmtBRL(totalIncome),  color: '#0066FF',        icon: '📥' },
          { label: 'Setores analisados',value: String(sectors.length), color: 'var(--emerald)', icon: '🏷️' },
        ].map((c) => (
          <div key={c.label} className="glass-card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{c.label}</span>
              <span style={{ fontSize: 18 }}>{c.icon}</span>
            </div>
            <div style={{ fontFamily: 'Sora', fontSize: 22, fontWeight: 800, color: c.color }}>
              {loading ? '—' : c.value}
            </div>
          </div>
        ))}
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div style={{ background: 'rgba(255,107,107,0.08)', border: '1px solid rgba(255,107,107,0.25)', borderRadius: 14, padding: '14px 18px', marginBottom: 20 }}>
          <div style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 14, color: '#FF8080', marginBottom: 8 }}>⚠️ Gastos acima do recomendado</div>
          {alerts.map(a => (
            <div key={a.category} style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 4 }}>
              • {a.icon} <strong>{a.label}</strong>: {a.percentage}% do seu gasto (ideal: {IDEAL_PCT[a.category]}%)
            </div>
          ))}
          <Link href="/dashboard/ia" style={{ display: 'inline-block', marginTop: 10, fontSize: 13, color: 'var(--azure-light)', fontWeight: 600, textDecoration: 'none' }}>
            Pedir análise à Amaro AI →
          </Link>
        </div>
      )}

      {/* Sector bars */}
      <div className="glass-card" style={{ padding: '24px', marginBottom: 20 }}>
        <h2 style={{ fontFamily: 'Sora', fontSize: 16, fontWeight: 700, marginBottom: 22 }}>
          Distribuição de Gastos — {new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
        </h2>
        {loading ? (
          <p style={{ color: 'var(--text-muted)' }}>Carregando...</p>
        ) : sectors.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: 12 }}>Nenhuma despesa registrada ainda.</p>
            <Link href="/dashboard/transacoes" style={{ background: 'linear-gradient(135deg, #1A6FFF, #0047CC)', color: 'white', padding: '10px 20px', borderRadius: 11, textDecoration: 'none', fontFamily: 'Sora', fontWeight: 700, fontSize: 13 }}>
              Adicionar transações
            </Link>
          </div>
        ) : (
          sectors.map((sector) => {
            const ideal = IDEAL_PCT[sector.category];
            const over  = ideal !== undefined && sector.percentage > ideal + 5;
            return (
              <div key={sector.category} style={{ marginBottom: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 18 }}>{sector.icon}</span>
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{sector.label}</span>
                    {over && <span style={{ fontSize: 10, background: 'rgba(255,107,107,0.15)', color: '#FF8080', padding: '2px 8px', borderRadius: 999, fontWeight: 700 }}>ACIMA DO IDEAL</span>}
                  </div>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{ideal !== undefined ? `ideal: ${ideal}%` : 'personalizado'}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: over ? '#FF6B6B' : sector.color }}>{sector.percentage}%</span>
                    <span style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 14, minWidth: 90, textAlign: 'right' }}>{fmtBRL(sector.total)}</span>
                  </div>
                </div>
                <div style={{ height: 8, borderRadius: 4, background: 'var(--dark-4)', position: 'relative' }}>
                  <div style={{ height: '100%', width: `${Math.min(sector.percentage, 100)}%`, borderRadius: 4, background: over ? '#FF6B6B' : sector.color, transition: 'width 0.6s ease' }} />
                  {ideal !== undefined && (
                    <div style={{ position: 'absolute', top: -2, bottom: -2, width: 2, borderRadius: 1, background: 'rgba(255,255,255,0.2)', left: `${Math.min(ideal, 100)}%` }} title={`Meta: ${ideal}%`} />
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Tips */}
      <div className="glass-card" style={{ padding: '20px 22px', border: '1px solid rgba(0,200,150,0.2)', background: 'rgba(0,200,150,0.04)' }}>
        <div style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 14, color: 'var(--emerald)', marginBottom: 10 }}>💡 Dica</div>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          A linha branca na barra indica o percentual ideal para cada categoria. Quando a barra ultrapassa a linha, seus gastos estão acima do recomendado. Use a{' '}
          <Link href="/dashboard/ia" style={{ color: 'var(--azure-light)', fontWeight: 600, textDecoration: 'none' }}>Amaro AI</Link>
          {' '}para criar um plano de ajuste personalizado.
        </p>
      </div>
    </div>
  );
}
