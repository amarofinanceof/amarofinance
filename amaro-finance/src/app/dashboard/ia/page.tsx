'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getUserTransactions, buildSectorAnalysis } from '@/lib/firestore';

interface Message { role: 'user' | 'assistant'; content: string; }

const SUGGESTIONS = [
  'Como posso economizar mais este mês?',
  'Analise meus gastos por categoria',
  'Crie um plano para juntar R$ 10.000',
  'Quais são meus maiores gastos?',
  'Como montar uma reserva de emergência?',
];

export default function IAPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: `Olá! Sou a **Amaro AI**, sua consultora financeira pessoal. Tenho acesso ao seu histórico de transações e posso te ajudar a:\n\n• Analisar e controlar seus gastos\n• Criar planos de economia personalizados\n• Simular crescimento patrimonial\n• Responder dúvidas financeiras\n\nComo posso te ajudar hoje?` },
  ]);
  const [input,   setInput]   = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const buildContext = async () => {
    if (!user) return '';
    try {
      const txs = await getUserTransactions(user.uid);
      const sectors = buildSectorAnalysis(txs);
      const income  = txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
      const expense = txs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
      const recent  = txs.slice(0, 10).map(t => `${t.description} (${t.type === 'income' ? '+' : '-'}R$${t.amount.toFixed(2)}, ${t.category})`).join('; ');
      const sectorStr = sectors.map(s => `${s.label}: R$${s.total.toFixed(2)} (${s.percentage}%)`).join(', ');
      return `\n\n[DADOS FINANCEIROS DO USUÁRIO — ${new Date().toLocaleDateString('pt-BR')}]\nNome: ${user.name} | Plano: ${user.plan}\nReceitas: R$${income.toFixed(2)} | Despesas: R$${expense.toFixed(2)} | Saldo: R$${(income-expense).toFixed(2)}\nGastos por setor: ${sectorStr || 'sem dados'}\nÚltimas transações: ${recent || 'sem transações'}`;
    } catch { return ''; }
  };

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    try {
      const ctx  = await buildContext();
      const hist = [...messages, userMsg].map(m => ({ role: m.role, content: m.content }));
      const res  = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `Você é a Amaro AI, consultora financeira pessoal integrada ao app Amaro Finance. Responda sempre em português brasileiro, de forma clara, objetiva e empática. Use dados reais do usuário quando disponíveis. Forneça análises concretas com números. Não faça recomendações de investimento — apenas análises informativas. Nunca minta ou invente dados.${ctx}`,
          messages: hist,
        }),
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text ?? 'Desculpe, tente novamente.';
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Ocorreu um erro. Verifique sua conexão e tente novamente.' }]);
    } finally { setLoading(false); }
  };

  const renderContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return <strong key={i} style={{ color: 'var(--text-primary)', display: 'block', marginBottom: 4 }}>{line.slice(2, -2)}</strong>;
      }
      if (line.startsWith('• ') || line.startsWith('- ')) {
        return <div key={i} style={{ paddingLeft: 12, marginBottom: 3 }}>{line}</div>;
      }
      return <span key={i}>{line}{i < text.split('\n').length - 1 ? <br /> : null}</span>;
    });
  };

  return (
    <div style={{ maxWidth: 760, display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)' }}>
      {/* Header */}
      <div style={{ marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: 'linear-gradient(135deg, var(--azure), var(--emerald))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🤖</div>
          <div>
            <h1 style={{ fontFamily: 'Sora', fontSize: 20, fontWeight: 800 }}>Amaro AI</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--emerald)', display: 'inline-block' }} />
              <span style={{ fontSize: 12, color: 'var(--emerald)' }}>Online · Analisando seus dados</span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="glass-card" style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', marginBottom: 14 }}>
        <div style={{ flex: 1, overflowY: 'auto', padding: '22px' }}>
          {messages.map((msg, i) => (
            <div key={i} style={{ marginBottom: 16, display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
              {msg.role === 'assistant' && (
                <div style={{ width: 28, height: 28, borderRadius: 7, background: 'linear-gradient(135deg, var(--azure), var(--emerald))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, flexShrink: 0, marginRight: 10, alignSelf: 'flex-start' }}>🤖</div>
              )}
              <div style={{
                maxWidth: '80%', padding: '12px 16px', borderRadius: msg.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                background: msg.role === 'user' ? 'linear-gradient(135deg, var(--azure), var(--azure-dark))' : 'var(--dark-4)',
                fontSize: 14, lineHeight: 1.6, color: 'var(--text-primary)',
              }}>
                {renderContent(msg.content)}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 28, height: 28, borderRadius: 7, background: 'linear-gradient(135deg, var(--azure), var(--emerald))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>🤖</div>
              <div style={{ padding: '12px 18px', background: 'var(--dark-4)', borderRadius: '16px 16px 16px 4px' }}>
                <div style={{ display: 'flex', gap: 5 }}>
                  {[0, 1, 2].map(d => <span key={d} style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--azure)', display: 'inline-block', animation: `pulse-dot 1.2s ${d * 0.2}s infinite` }} />)}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={{ padding: '14px 18px', borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <input
              className="input-field"
              placeholder="Faça uma pergunta sobre suas finanças..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send(input)}
              disabled={loading}
            />
            <button
              onClick={() => send(input)}
              disabled={loading || !input.trim()}
              style={{
                padding: '0 20px', borderRadius: 12, border: 'none', flexShrink: 0,
                background: loading || !input.trim() ? 'var(--surface-2)' : 'linear-gradient(135deg, #1A6FFF, #0047CC)',
                color: 'white', fontFamily: 'Sora', fontWeight: 700, fontSize: 14,
                cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
              }}
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* Suggestions */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {SUGGESTIONS.map(s => (
          <button key={s} onClick={() => send(s)} disabled={loading} style={{
            padding: '7px 14px', borderRadius: 999, border: '1px solid var(--border)',
            background: 'var(--surface)', color: 'var(--text-secondary)', fontSize: 12,
            cursor: 'pointer', transition: 'all 0.15s', fontFamily: 'DM Sans',
          }}>
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
