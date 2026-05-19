'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import {
  getUserTransactions, addTransaction, deleteTransaction,
  BUILTIN_LABELS, BUILTIN_ICONS, BUILTIN_COLORS,
  getUserCustomCategories,
} from '@/lib/firestore';
import { Transaction, CustomCategory } from '@/types';

export default function TransacoesPage() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [customCats, setCustomCats]   = useState<CustomCategory[]>([]);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving]     = useState(false);
  const [filter, setFilter]     = useState<'all' | 'income' | 'expense'>('all');

  const allCategories = [
    ...Object.keys(BUILTIN_LABELS).map((id) => ({ id, label: BUILTIN_LABELS[id], icon: BUILTIN_ICONS[id], color: BUILTIN_COLORS[id] })),
    ...customCats,
  ];

  const [form, setForm] = useState({
    description: '',
    amount: '',
    type: 'expense' as 'income' | 'expense',
    category: 'alimentacao',
    date: new Date().toISOString().split('T')[0],
  });

  const load = async () => {
    if (!user) return;
    setLoading(true);
    const [data, cats] = await Promise.all([
      getUserTransactions(user.uid),
      getUserCustomCategories(user.uid),
    ]);
    setTransactions(data);
    setCustomCats(cats);
    setLoading(false);
  };

  useEffect(() => { load(); }, [user]);

  const getCatIcon  = (id: string) => customCats.find(c => c.id === id)?.icon  ?? BUILTIN_ICONS[id]  ?? '📦';
  const getCatLabel = (id: string) => customCats.find(c => c.id === id)?.label ?? BUILTIN_LABELS[id] ?? id;
  const getCatColor = (id: string) => customCats.find(c => c.id === id)?.color ?? BUILTIN_COLORS[id] ?? '#8896B3';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    try {
      await addTransaction(user.uid, {
        description: form.description,
        amount: parseFloat(form.amount.replace(',', '.')),
        type: form.type,
        category: form.category,
        date: new Date(form.date + 'T12:00:00'),
      });
      setForm({ description: '', amount: '', type: 'expense', category: 'alimentacao', date: new Date().toISOString().split('T')[0] });
      setShowForm(false);
      await load();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Excluir esta transação?')) return;
    await deleteTransaction(id);
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const filtered = filter === 'all' ? transactions : transactions.filter((t) => t.type === filter);
  const fmtBRL = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

  const income  = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  return (
    <div style={{ maxWidth: 920 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: 'Sora', fontSize: 24, fontWeight: 800 }}>Transações</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 4 }}>
            Gerencie todas as suas receitas e despesas
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            padding: '11px 22px', borderRadius: 12, border: 'none',
            background: 'linear-gradient(135deg, #1A6FFF, var(--azure-dark))',
            color: 'white', fontFamily: 'Sora', fontWeight: 700, fontSize: 14,
            cursor: 'pointer', boxShadow: '0 6px 20px rgba(0,102,255,0.3)',
          }}
        >
          {showForm ? '✕ Fechar' : '+ Nova transação'}
        </button>
      </div>

      {/* Summary */}
      <div className="grid-3-cols" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Receitas', value: income,          color: '#00C896', icon: '📥' },
          { label: 'Despesas', value: expense,          color: '#FF6B6B', icon: '📤' },
          { label: 'Saldo',    value: income - expense, color: income - expense >= 0 ? '#00C896' : '#FF6B6B', icon: '💰' },
        ].map((c) => (
          <div key={c.label} className="glass-card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 500 }}>{c.label}</span>
              <span style={{ fontSize: 18 }}>{c.icon}</span>
            </div>
            <div style={{ fontFamily: 'Sora', fontSize: 22, fontWeight: 800, color: c.color }}>
              {loading ? '—' : fmtBRL(c.value)}
            </div>
          </div>
        ))}
      </div>

      {/* Add form */}
      {showForm && (
        <div className="glass-card" style={{ padding: 26, marginBottom: 24, border: '1px solid rgba(0,102,255,0.25)' }}>
          <h2 style={{ fontFamily: 'Sora', fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Nova Transação</h2>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6, fontWeight: 600 }}>Descrição</label>
                <input className="input-field" placeholder="Ex: Almoço, Gasolina..." value={form.description}
                  onChange={(e) => setForm(f => ({ ...f, description: e.target.value }))} required />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6, fontWeight: 600 }}>Valor (R$)</label>
                <input className="input-field" type="number" step="0.01" min="0" placeholder="0,00" value={form.amount}
                  onChange={(e) => setForm(f => ({ ...f, amount: e.target.value }))} required />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6, fontWeight: 600 }}>Tipo</label>
                <select className="input-field" value={form.type} onChange={(e) => setForm(f => ({ ...f, type: e.target.value as 'income' | 'expense' }))}>
                  <option value="expense">Despesa</option>
                  <option value="income">Receita</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6, fontWeight: 600 }}>Data</label>
                <input className="input-field" type="date" value={form.date} onChange={(e) => setForm(f => ({ ...f, date: e.target.value }))} required />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6, fontWeight: 600 }}>Categoria</label>
                <select className="input-field" value={form.category} onChange={(e) => setForm(f => ({ ...f, category: e.target.value }))}>
                  <optgroup label="Categorias padrão">
                    {Object.keys(BUILTIN_LABELS).map((id) => (
                      <option key={id} value={id}>{BUILTIN_ICONS[id]} {BUILTIN_LABELS[id]}</option>
                    ))}
                  </optgroup>
                  {customCats.length > 0 && (
                    <optgroup label="Minhas categorias">
                      {customCats.map((c) => (
                        <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
                      ))}
                    </optgroup>
                  )}
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="submit" disabled={saving} style={{
                padding: '11px 26px', borderRadius: 12, border: 'none',
                background: 'linear-gradient(135deg, #1A6FFF, var(--azure-dark))',
                color: 'white', fontFamily: 'Sora', fontWeight: 700, fontSize: 14, cursor: 'pointer',
              }}>
                {saving ? 'Salvando...' : 'Salvar transação'}
              </button>
              <button type="button" onClick={() => setShowForm(false)} style={{
                padding: '11px 20px', borderRadius: 12, border: '1px solid var(--border)',
                background: 'transparent', color: 'var(--text-secondary)', fontSize: 14, cursor: 'pointer',
              }}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
        {(['all', 'income', 'expense'] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: '8px 18px', borderRadius: 10, border: 'none', cursor: 'pointer',
            fontFamily: 'Sora', fontWeight: 600, fontSize: 13,
            background: filter === f ? 'var(--azure)' : 'var(--surface)',
            color: filter === f ? 'white' : 'var(--text-secondary)',
          }}>
            {f === 'all' ? 'Todas' : f === 'income' ? 'Receitas' : 'Despesas'}
          </button>
        ))}
      </div>

      {/* Transaction list */}
      <div className="glass-card" style={{ overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>Carregando...</div>
        ) : filtered.length === 0 ? (
          <div style={{ padding: 40, textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: 12 }}>Nenhuma transação encontrada.</p>
            <button onClick={() => setShowForm(true)} style={{
              padding: '10px 22px', borderRadius: 11, border: 'none',
              background: 'linear-gradient(135deg, #1A6FFF, var(--azure-dark))',
              color: 'white', fontFamily: 'Sora', fontWeight: 700, fontSize: 13, cursor: 'pointer',
            }}>+ Adicionar</button>
          </div>
        ) : (
          <div>
            {filtered.map((t, i) => (
              <div key={t.id} style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '14px 22px',
                borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none',
                transition: 'background 0.15s',
              }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                  background: `${getCatColor(t.category)}20`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                }}>
                  {getCatIcon(t.category)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {t.description}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                    {getCatLabel(t.category)} · {new Date(t.date).toLocaleDateString('pt-BR')}
                  </div>
                </div>
                <div style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 15, flexShrink: 0, color: t.type === 'income' ? '#00C896' : '#FF6B6B' }}>
                  {t.type === 'income' ? '+' : '-'}{fmtBRL(t.amount)}
                </div>
                <button onClick={() => handleDelete(t.id)} style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'var(--text-muted)', fontSize: 16, padding: '4px 8px',
                  borderRadius: 6, transition: 'color 0.2s',
                }}>
                  🗑
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
