'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { getUserTransactions, buildSectorAnalysis, getUserCustomCategories, BUILTIN_ICONS, BUILTIN_COLORS } from '@/lib/firestore';
import { Transaction } from '@/types';

const fmtBRL = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

export default function DashboardPage() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const [txs, cats] = await Promise.all([
        getUserTransactions(user.uid),
        getUserCustomCategories(user.uid),
      ]);
      setTransactions(txs);
      setLoading(false);
    })();
  }, [user]);

  const income  = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;
  const recent  = transactions.slice(0, 5);

  const getCatIcon  = (cat: string) => BUILTIN_ICONS[cat]  ?? '📦';
  const getCatColor = (cat: string) => BUILTIN_COLORS[cat] ?? '#8896B3';

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';

  const shortcuts = [
    { href: '/dashboard/transacoes',    icon: '➕', label: 'Nova Transação',      color: 'var(--azure)' },
    { href: '/dashboard/ia',            icon: '🤖', label: 'Amaro AI',            color: 'var(--emerald)' },
    { href: '/dashboard/setorial',      icon: '📊', label: 'Análise Setorial',    color: 'var(--gold)' },
    { href: '/dashboard/investimentos', icon: '📈', label: 'Investimentos',        color: '#DDA0DD' },
  ];

  return (
    <div style={{ maxWidth: 1000 }}>
      {/* Header */}
      <div style={{ marginBottom: 30 }}>
        <h1 style={{ fontFamily: 'Sora', fontSize: 26, fontWeight: 800, marginBottom: 4 }}>
          {greeting}, {user?.name.split(' ')[0]} 👋
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
          {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      </div>

      {/* Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }} className="grid-3-cols">
        {[
          { label: 'Saldo atual',   value: balance, color: balance >= 0 ? '#00C896' : '#FF6B6B', icon: '💰' },
          { label: 'Receitas',      value: income,  color: '#0066FF',  icon: '📥' },
          { label: 'Despesas',      value: expense, color: '#FF6B6B',  icon: '📤' },
        ].map((c) => (
          <div key={c.label} className="glass-card" style={{ padding: '22px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 500 }}>{c.label}</span>
              <span style={{ fontSize: 20 }}>{c.icon}</span>
            </div>
            <div style={{ fontFamily: 'Sora', fontSize: 24, fontWeight: 800, color: c.color }}>
              {loading ? '—' : fmtBRL(c.value)}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Este mês</div>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginBottom: 18 }} className="grid-2-cols">
        {/* Recent transactions */}
        <div className="glass-card" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h2 style={{ fontFamily: 'Sora', fontSize: 15, fontWeight: 700 }}>Últimas transações</h2>
            <Link href="/dashboard/transacoes" style={{ fontSize: 12, color: 'var(--azure-light)', textDecoration: 'none', fontWeight: 600 }}>Ver todas →</Link>
          </div>
          {loading ? (
            <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Carregando...</p>
          ) : recent.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 12 }}>Nenhuma transação ainda.</p>
              <Link href="/dashboard/transacoes" style={{ background: 'linear-gradient(135deg, #1A6FFF, #0047CC)', color: 'white', padding: '9px 18px', borderRadius: 10, textDecoration: 'none', fontSize: 13, fontFamily: 'Sora', fontWeight: 700 }}>
                Adicionar primeira
              </Link>
            </div>
          ) : (
            recent.map((t, i) => (
              <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < recent.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: `${getCatColor(t.category)}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>
                  {getCatIcon(t.category)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.description}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{new Date(t.date).toLocaleDateString('pt-BR')}</div>
                </div>
                <div style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 13, color: t.type === 'income' ? '#00C896' : '#FF6B6B', flexShrink: 0 }}>
                  {t.type === 'income' ? '+' : '-'}{fmtBRL(t.amount)}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Top categories */}
        <div className="glass-card" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h2 style={{ fontFamily: 'Sora', fontSize: 15, fontWeight: 700 }}>Top categorias</h2>
            <Link href="/dashboard/setorial" style={{ fontSize: 12, color: 'var(--azure-light)', textDecoration: 'none', fontWeight: 600 }}>Análise completa →</Link>
          </div>
          {loading ? (
            <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Carregando...</p>
          ) : expense === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: 13, textAlign: 'center', paddingTop: 20 }}>Sem despesas registradas.</p>
          ) : (
            buildSectorAnalysis(transactions).slice(0, 5).map((sector) => (
              <div key={sector.category} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: 13 }}>
                  <span>{sector.icon} {sector.label}</span>
                  <span style={{ fontWeight: 600 }}>{fmtBRL(sector.total)}</span>
                </div>
                <div style={{ height: 5, borderRadius: 3, background: 'var(--dark-4)' }}>
                  <div style={{ height: '100%', width: `${sector.percentage}%`, borderRadius: 3, background: sector.color, transition: 'width 0.6s ease' }} />
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Shortcuts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }} className="grid-4-cols">
        {shortcuts.map((s) => (
          <Link key={s.href} href={s.href} style={{ textDecoration: 'none' }}>
            <div className="glass-card" style={{ padding: '20px 16px', textAlign: 'center', cursor: 'pointer', transition: 'transform 0.2s, border-color 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
            >
              <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: s.color, fontFamily: 'Sora', lineHeight: 1.3 }}>{s.label}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Plan upgrade banner (free users) */}
      {user?.plan === 'free' && (
        <div style={{ marginTop: 20, padding: '18px 22px', background: 'linear-gradient(135deg, rgba(0,102,255,0.1), rgba(0,200,150,0.08))', border: '1px solid rgba(0,102,255,0.2)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14 }}>
          <div>
            <div style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 15, marginBottom: 3 }}>🚀 Conecte seu banco com Open Finance</div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Importe transações automaticamente no plano Smart — R$ 19,90/mês</div>
          </div>
          <Link href="/planos" style={{ background: 'linear-gradient(135deg, #1A6FFF, #0047CC)', color: 'white', padding: '10px 22px', borderRadius: 11, textDecoration: 'none', fontFamily: 'Sora', fontWeight: 700, fontSize: 13, whiteSpace: 'nowrap', boxShadow: '0 4px 16px rgba(0,102,255,0.3)' }}>
            Ver planos →
          </Link>
        </div>
      )}
    </div>
  );
}
