'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';

interface InvestmentResult {
  ticker: string;
  name: string;
  type: string;
  score: number;
  metrics: { label: string; value: string; color: string }[];
  analysis: string;
  risk: string;
  riskColor: string;
}

const TYPE_OPTIONS = [
  { value: 'acao', label: '📈 Ação' },
  { value: 'fii', label: '🏢 Fundo Imobiliário (FII)' },
  { value: 'rf_pre', label: '🔒 Renda Fixa Pré-fixada' },
  { value: 'rf_pos', label: '📊 Renda Fixa Pós-fixada' },
];

export default function InvestimentosPage() {
  const { user } = useAuth();
  const [ticker, setTicker] = useState('');
  const [type, setType] = useState('fii');
  const [result, setResult] = useState<InvestmentResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isPro = user?.plan === 'pro';

  const canAnalyze = isPro;

  const analyze = async () => {
    if (!ticker.trim() || !canAnalyze) return;
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const prompt = `Você é um analista financeiro do app Amaro Finance. Faça uma análise completa do investimento "${ticker.trim().toUpperCase()}" (tipo: ${type}) com base em dados públicos disponíveis.

IMPORTANTE: Esta é uma ANÁLISE informativa, NÃO uma recomendação de investimento. Deixe isso claro.

Retorne APENAS um JSON válido com esta estrutura exata (sem markdown, sem texto extra):
{
  "ticker": "string",
  "name": "nome completo do ativo",
  "type": "${type}",
  "score": número de 0 a 100,
  "metrics": [
    {"label": "nome do indicador", "value": "valor", "color": "#hexcolor"}
  ],
  "analysis": "análise detalhada em 3-4 parágrafos em português, destacando pontos positivos, negativos e contexto de mercado",
  "risk": "Baixo | Médio | Alto",
  "riskColor": "#hexcolor para o risco"
}

Para métricas use: DY, P/VP, P/L, Liquidez Diária, Vacância (FIIs), CAGR, Volatilidade, Rating (RF), Taxa, etc — conforme o tipo de ativo.
Cores para métricas: verde (#00C896) para bom, amarelo (#F5B800) para neutro, vermelho (#FF6B6B) para atenção.`;

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{ role: 'user', content: prompt }],
        }),
      });

      const data = await response.json();
      const raw = data.content?.[0]?.text ?? '';
      const clean = raw.replace(/```json|```/g, '').trim();
      const parsed: InvestmentResult = JSON.parse(clean);
      setResult(parsed);
    } catch {
      setError('Não foi possível analisar este ativo. Verifique o ticker e tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '32px 32px 48px', maxWidth: 900 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: 'Sora', fontSize: 24, fontWeight: 800 }}>Análise de Investimentos</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 4 }}>
          Análise fundamentalista de ações, FIIs e renda fixa — informativa, não uma recomendação.
        </p>
      </div>

      {!canAnalyze ? (
        <div className="glass-card" style={{ padding: 40, textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
          <h2 style={{ fontFamily: 'Sora', fontSize: 20, fontWeight: 700, marginBottom: 12 }}>
            Recurso exclusivo do plano Pro
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14, maxWidth: 420, margin: '0 auto 24px' }}>
            Análise de ações, FIIs e renda fixa com IA está disponível no plano Pro — R$ 34,90/mês.
          </p>
          <a
            href="/planos"
            style={{
              display: 'inline-block', padding: '12px 28px', borderRadius: 12,
              background: 'linear-gradient(135deg, #0066FF, #0047CC)',
              color: 'white', textDecoration: 'none', fontFamily: 'Sora', fontWeight: 700, fontSize: 14,
            }}
          >
            Ver planos
          </a>
        </div>
      ) : (
        <>
          {/* Disclaimer */}
          <div style={{
            background: 'rgba(245,184,0,0.08)', border: '1px solid rgba(245,184,0,0.25)',
            borderRadius: 12, padding: '12px 18px', marginBottom: 24,
            fontSize: 13, color: '#F5C842', lineHeight: 1.5,
          }}>
            ⚠️ <strong>Aviso:</strong> As análises são meramente informativas e educacionais. Não constituem recomendação de investimento. Consulte um planejador financeiro certificado (CFP) antes de investir.
          </div>

          {/* Search */}
          <div className="glass-card" style={{ padding: 28, marginBottom: 28 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 16, alignItems: 'flex-end' }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, color: 'var(--text-secondary)', marginBottom: 6 }}>
                  Ticker / Código do ativo
                </label>
                <input
                  className="input-field"
                  placeholder="Ex: MXRF11, PETR4, CDB 120% CDI..."
                  value={ticker}
                  onChange={(e) => setTicker(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && analyze()}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, color: 'var(--text-secondary)', marginBottom: 6 }}>
                  Tipo de ativo
                </label>
                <select
                  className="input-field"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  {TYPE_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={analyze}
                disabled={loading || !ticker.trim()}
                style={{
                  padding: '12px 24px', borderRadius: 12,
                  background: loading || !ticker.trim() ? 'var(--surface-2)' : 'linear-gradient(135deg, #0066FF, #0047CC)',
                  color: 'white', border: 'none', cursor: loading || !ticker.trim() ? 'not-allowed' : 'pointer',
                  fontFamily: 'Sora', fontWeight: 700, fontSize: 14, whiteSpace: 'nowrap',
                  height: 46,
                }}
              >
                {loading ? 'Analisando...' : '🔍 Analisar'}
              </button>
            </div>
          </div>

          {error && (
            <div style={{
              background: 'rgba(255,107,107,0.1)', border: '1px solid rgba(255,107,107,0.25)',
              borderRadius: 10, padding: '12px 18px', marginBottom: 20,
              fontSize: 13, color: '#FF8888',
            }}>
              {error}
            </div>
          )}

          {loading && (
            <div className="glass-card" style={{ padding: 48, textAlign: 'center' }}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>🔍</div>
              <p style={{ color: 'var(--text-secondary)', fontSize: 15 }}>
                Analisando {ticker.toUpperCase()}...
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 8 }}>
                Coletando dados e gerando análise fundamentalista
              </p>
            </div>
          )}

          {result && (
            <div>
              {/* Header */}
              <div className="glass-card" style={{ padding: 28, marginBottom: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
                      <h2 style={{ fontFamily: 'Sora', fontSize: 28, fontWeight: 800, color: 'var(--azure-light)' }}>
                        {result.ticker}
                      </h2>
                      <span style={{
                        padding: '4px 12px', borderRadius: 999, fontSize: 11, fontWeight: 700,
                        background: `${result.riskColor}20`,
                        color: result.riskColor, border: `1px solid ${result.riskColor}40`,
                      }}>
                        Risco {result.risk}
                      </span>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: 15 }}>{result.name}</p>
                  </div>

                  {/* Score */}
                  <div style={{ textAlign: 'center' }}>
                    <div style={{
                      width: 80, height: 80, borderRadius: '50%',
                      background: `conic-gradient(${result.score >= 70 ? '#00C896' : result.score >= 50 ? '#F5B800' : '#FF6B6B'} ${result.score * 3.6}deg, var(--dark-4) 0deg)`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      position: 'relative',
                    }}>
                      <div style={{
                        width: 62, height: 62, borderRadius: '50%', background: 'var(--dark-3)',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <span style={{ fontFamily: 'Sora', fontWeight: 800, fontSize: 20, color: result.score >= 70 ? '#00C896' : result.score >= 50 ? '#F5B800' : '#FF6B6B' }}>
                          {result.score}
                        </span>
                        <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>SCORE</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Metrics */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 12, marginBottom: 20 }}>
                {result.metrics.map((m, i) => (
                  <div key={i} className="glass-card" style={{ padding: '16px 18px' }}>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>{m.label}</div>
                    <div style={{ fontFamily: 'Sora', fontWeight: 800, fontSize: 22, color: m.color }}>{m.value}</div>
                  </div>
                ))}
              </div>

              {/* Analysis text */}
              <div className="glass-card" style={{ padding: 28 }}>
                <h3 style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 16, marginBottom: 16, color: 'var(--azure-light)' }}>
                  📋 Análise Amaro Finance
                </h3>
                <div style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.8 }}>
                  {result.analysis.split('\n').map((p, i) => p ? <p key={i} style={{ marginBottom: 12 }}>{p}</p> : null)}
                </div>
                <div style={{
                  marginTop: 20, padding: '12px 16px',
                  background: 'rgba(245,184,0,0.06)', border: '1px solid rgba(245,184,0,0.2)',
                  borderRadius: 10, fontSize: 12, color: '#F5C842',
                }}>
                  ⚠️ Esta análise é informativa e não constitui recomendação de investimento. Faça sua própria pesquisa (DYOR).
                </div>
              </div>
            </div>
          )}

          {/* Popular searches */}
          {!result && !loading && (
            <div>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12, fontWeight: 500 }}>
                ANÁLISES POPULARES
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {[
                  { t: 'MXRF11', type: 'fii' },
                  { t: 'HGLG11', type: 'fii' },
                  { t: 'PETR4', type: 'acao' },
                  { t: 'VALE3', type: 'acao' },
                  { t: 'ITUB4', type: 'acao' },
                  { t: 'Tesouro IPCA+', type: 'rf_pos' },
                ].map((s) => (
                  <button
                    key={s.t}
                    onClick={() => { setTicker(s.t); setType(s.type); }}
                    style={{
                      padding: '8px 16px', borderRadius: 20, border: '1px solid var(--border)',
                      background: 'var(--surface)', color: 'var(--text-secondary)', fontSize: 13,
                      fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s', fontFamily: 'Sora',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--azure)'; e.currentTarget.style.color = 'var(--azure-light)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                  >
                    {s.t}
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
