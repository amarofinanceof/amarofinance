'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

const PLAN_LABELS: Record<string, string> = {
  free:  'Grátis — R$ 0/mês',
  smart: 'Smart — R$ 19,90/mês',
  pro:   'Pro — R$ 34,90/mês',
};

function CadastroForm() {
  const { register } = useAuth();
  const router       = useRouter();
  const params       = useSearchParams();
  const planParam    = (params.get('plan') ?? 'free') as 'free' | 'smart' | 'pro';

  const [form, setForm] = useState({
    name: '', cpf: '', email: '', password: '', confirm: '',
    plan: planParam,
  });
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const formatCPF = (v: string) => {
    const d = v.replace(/\D/g, '').slice(0, 11);
    return d.replace(/(\d{3})(\d{3})(\d{3})(\d{0,2})/, (_,a,b,c,e) =>
      e ? `${a}.${b}.${c}-${e}` : c ? `${a}.${b}.${c}` : b ? `${a}.${b}` : a
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) { setError('As senhas não coincidem.'); return; }
    if (form.password.length < 6)       { setError('Senha deve ter ao menos 6 caracteres.'); return; }
    setLoading(true);
    try {
      await register(form.email, form.password, form.name, form.plan, form.cpf);
      router.push('/dashboard');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('email-already-in-use')) setError('Este e-mail já está cadastrado.');
      else setError('Erro ao criar conta. Tente novamente.');
    } finally { setLoading(false); }
  };

  const plans: { id: 'free' | 'smart' | 'pro'; label: string; price: string; color: string; highlight?: boolean }[] = [
    { id: 'free',  label: 'Grátis',  price: 'R$ 0',    color: '#8896B3' },
    { id: 'smart', label: 'Smart',   price: 'R$ 19,90', color: '#0066FF', highlight: true },
    { id: 'pro',   label: 'Pro',     price: 'R$ 34,90', color: '#00C896' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px 60px', position: 'relative' }}>
      {/* bg */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 50% at 20% 20%, rgba(0,102,255,0.1) 0%, transparent 60%), radial-gradient(ellipse 50% 50% at 80% 80%, rgba(0,200,150,0.08) 0%, transparent 60%)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 500, position: 'relative', zIndex: 1 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          <Link href="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 38, height: 38, borderRadius: 11, background: 'linear-gradient(135deg, #0066FF, #00C896)', padding: 3, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Image src="/logo.svg" alt="Logo" width={30} height={30} />
            </div>
            <span style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 20, color: 'var(--text-primary)' }}>
              Amaro <span className="gradient-text">Finance</span>
            </span>
          </Link>
        </div>

        <div className="glass-card" style={{ padding: '34px 30px', boxShadow: '0 24px 80px rgba(0,0,0,0.35)' }}>
          <h1 style={{ fontFamily: 'Sora', fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Criar sua conta</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 26 }}>Grátis para começar, sem cartão de crédito.</p>

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Nome completo</label>
                <input className="input-field" placeholder="Seu nome" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, letterSpacing: '0.05em', textTransform: 'uppercase' }}>CPF</label>
                <input className="input-field" placeholder="000.000.000-00" value={form.cpf} onChange={e => setForm(f => ({ ...f, cpf: formatCPF(e.target.value) }))} required />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, letterSpacing: '0.05em', textTransform: 'uppercase' }}>E-mail</label>
                <input className="input-field" type="email" placeholder="seu@email.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Senha</label>
                <input className="input-field" type="password" placeholder="Mínimo 6 caracteres" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Confirmar senha</label>
                <input className="input-field" type="password" placeholder="Repita a senha" value={form.confirm} onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))} required />
              </div>
            </div>

            {/* Plan picker */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 10, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Escolha seu plano</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {plans.map((p) => (
                  <label key={p.id} onClick={() => setForm(f => ({ ...f, plan: p.id }))} style={{
                    display: 'flex', alignItems: 'center', gap: 13, padding: '13px 16px',
                    borderRadius: 13, cursor: 'pointer', transition: 'all 0.18s',
                    border: form.plan === p.id ? `1.5px solid ${p.color}` : '1px solid var(--border)',
                    background: form.plan === p.id ? `${p.color}12` : 'var(--dark-4)',
                  }}>
                    <div style={{
                      width: 18, height: 18, borderRadius: '50%', border: `2px solid ${p.color}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                      {form.plan === p.id && <div style={{ width: 9, height: 9, borderRadius: '50%', background: p.color }} />}
                    </div>
                    <span style={{ flex: 1, fontWeight: 600, fontSize: 14, color: form.plan === p.id ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                      {p.label}
                      {p.id === 'smart' && <span style={{ marginLeft: 7, fontSize: 10, background: 'rgba(0,102,255,0.2)', color: 'var(--azure-light)', padding: '2px 8px', borderRadius: 999, fontFamily: 'Sora', fontWeight: 700 }}>POPULAR</span>}
                    </span>
                    <span style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 15, color: p.color }}>{p.price}</span>
                  </label>
                ))}
              </div>
              {form.plan !== 'free' && (
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8, textAlign: 'center' }}>
                  ✓ 7 dias grátis · Cancele quando quiser
                </p>
              )}
            </div>

            {error && (
              <div style={{ background: 'rgba(255,107,107,0.1)', border: '1px solid rgba(255,107,107,0.3)', borderRadius: 12, padding: '12px 16px', marginBottom: 18, fontSize: 13, color: '#FF8080', textAlign: 'center' }}>
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} style={{
              width: '100%', padding: '15px', borderRadius: 14,
              background: loading ? 'var(--surface-2)' : 'linear-gradient(135deg, #1A6FFF, #0047CC)',
              color: 'white', fontFamily: 'Sora', fontWeight: 700, fontSize: 15,
              border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: loading ? 'none' : '0 8px 24px rgba(0,102,255,0.35)',
            }}>
              {loading ? 'Criando conta...' : 'Criar minha conta →'}
            </button>
          </form>

          <div style={{ margin: '22px 0', borderTop: '1px solid var(--border)' }} />
          <p style={{ textAlign: 'center', fontSize: 14, color: 'var(--text-secondary)' }}>
            Já tem conta?{' '}
            <Link href="/login" style={{ color: 'var(--azure-light)', fontWeight: 600, textDecoration: 'none' }}>Entrar</Link>
          </p>
        </div>
        <p style={{ textAlign: 'center', marginTop: 18, fontSize: 12, color: 'var(--text-muted)' }}>
          © 2026 Amaro Finance · Seus dados são protegidos com criptografia
        </p>
      </div>
    </div>
  );
}

export default function CadastroPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: 'var(--dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p style={{ color: 'var(--text-secondary)' }}>Carregando...</p></div>}>
      <CadastroForm />
    </Suspense>
  );
}
