'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      router.push('/dashboard');
    } catch {
      setError('E-mail ou senha inválidos. Verifique e tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--dark)',
    }}>
      {/* Background logo watermark */}
      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 0,
      }}>
        <div style={{
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,102,255,0.08) 0%, transparent 70%)',
          position: 'absolute',
        }} />
        <Image
          src="/logo.svg"
          alt=""
          width={480}
          height={480}
          style={{ opacity: 0.04, filter: 'blur(1px)' }}
          priority
        />
      </div>

      {/* Mesh gradient */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background: `
          radial-gradient(ellipse 60% 60% at 20% 20%, rgba(0,102,255,0.12) 0%, transparent 60%),
          radial-gradient(ellipse 50% 50% at 80% 80%, rgba(0,200,150,0.10) 0%, transparent 60%)
        `,
      }} />

      {/* Grid lines */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }} />

      {/* Content */}
      <div style={{ width: '100%', maxWidth: 420, position: 'relative', zIndex: 1 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <Link href="/" style={{ textDecoration: 'none', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 72, height: 72, borderRadius: 20,
              background: 'linear-gradient(135deg, #0066FF, #00C896)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 32px rgba(0,102,255,0.4), 0 0 0 1px rgba(255,255,255,0.08)',
              padding: 4,
            }}>
              <Image src="/logo.svg" alt="Amaro Finance" width={56} height={56} />
            </div>
            <div>
              <span style={{ fontFamily: 'Sora', fontWeight: 800, fontSize: 22, color: 'var(--text-primary)' }}>
                Amaro <span className="gradient-text">Finance</span>
              </span>
            </div>
          </Link>
          <p style={{ marginTop: 6, color: 'var(--text-secondary)', fontSize: 14 }}>
            Bem-vindo de volta
          </p>
        </div>

        {/* Card */}
        <div className="glass-card" style={{
          padding: '36px 32px',
          boxShadow: '0 24px 80px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.06)',
        }}>
          <h1 style={{ fontFamily: 'Sora', fontSize: 22, fontWeight: 700, marginBottom: 28, textAlign: 'center' }}>
            Entrar na sua conta
          </h1>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 7, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                E-mail
              </label>
              <input
                type="email"
                className="input-field"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  Senha
                </label>
              </div>
              <input
                type="password"
                className="input-field"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <div style={{
                background: 'rgba(255,107,107,0.1)', border: '1px solid rgba(255,107,107,0.3)',
                borderRadius: 12, padding: '12px 16px', marginBottom: 20,
                fontSize: 13, color: '#FF8080', textAlign: 'center',
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%', padding: '15px', borderRadius: 14,
                background: loading ? 'var(--surface-2)' : 'linear-gradient(135deg, #1A6FFF, var(--azure-dark))',
                color: 'white', fontFamily: 'Sora', fontWeight: 700, fontSize: 15,
                border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s',
                boxShadow: loading ? 'none' : '0 8px 24px rgba(0,102,255,0.35)',
              }}
            >
              {loading ? 'Entrando...' : 'Entrar →'}
            </button>
          </form>

          <div style={{ margin: '24px 0', borderTop: '1px solid var(--border)' }} />

          <p style={{ textAlign: 'center', fontSize: 14, color: 'var(--text-secondary)' }}>
            Não tem conta?{' '}
            <Link href="/cadastro" style={{ color: 'var(--azure-light)', fontWeight: 600, textDecoration: 'none' }}>
              Criar conta grátis
            </Link>
          </p>
        </div>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 12, color: 'var(--text-muted)' }}>
          © 2026 Amaro Finance · Dados protegidos e criptografados
        </p>
      </div>
    </div>
  );
}
