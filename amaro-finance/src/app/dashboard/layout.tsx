'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/hooks/useAuth';

const NAV_ITEMS = [
  { href: '/dashboard',               icon: '📊', label: 'Visão Geral' },
  { href: '/dashboard/transacoes',    icon: '💳', label: 'Transações' },
  { href: '/dashboard/setorial',      icon: '🏷️', label: 'Análise Setorial' },
  { href: '/dashboard/ia',            icon: '🤖', label: 'Amaro AI' },
  { href: '/dashboard/investimentos', icon: '📈', label: 'Investimentos' },
  { href: '/dashboard/openfinance',   icon: '🔗', label: 'Open Finance' },
  { href: '/dashboard/configuracoes', icon: '⚙️', label: 'Configurações' },
];

const PLAN_COLOR: Record<string, string> = {
  free:    '#8896B3',
  smart:   '#0066FF',
  pro:     '#00C896',
  
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const router   = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading, router]);

  // close sidebar on route change (mobile)
  useEffect(() => { setSidebarOpen(false); }, [pathname]);

  if (loading || !user) {
    return (
      <div className="mesh-bg" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <Image src="/logo.svg" alt="Amaro Finance" width={64} height={64} style={{ marginBottom: 16, opacity: 0.9 }} />
          <div style={{ fontFamily: 'Sora', fontSize: 20, fontWeight: 700, marginBottom: 8 }} className="gradient-text">Amaro Finance</div>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Carregando...</p>
        </div>
      </div>
    );
  }

  const planColor = PLAN_COLOR[user.plan] ?? '#8896B3';

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div style={{ padding: '22px 20px 18px', borderBottom: '1px solid var(--border)' }}>
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <Image src="/logo.svg" alt="Logo" width={34} height={34} style={{ borderRadius: 9 }} />
          <span style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 16, color: 'var(--text-primary)' }}>
            Amaro <span className="gradient-text">Finance</span>
          </span>
        </Link>
      </div>

      {/* User info */}
      <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--azure), var(--emerald))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Sora', fontWeight: 700, fontSize: 14, color: 'white', flexShrink: 0,
          }}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: 'Sora', fontWeight: 600, fontSize: 13, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user.name.split(' ')[0]}
            </div>
            <div style={{ fontSize: 10, fontWeight: 700, color: planColor, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Plano {user.plan}
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '10px 0', overflowY: 'auto' }}>
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          const locked = item.href === '/dashboard/openfinance' && user.plan === 'free';
          return (
            <Link
              key={item.href}
              href={locked ? '#' : item.href}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '11px 18px', textDecoration: 'none',
                background: active ? 'rgba(0,102,255,0.1)' : 'transparent',
                borderLeft: active ? '3px solid var(--azure)' : '3px solid transparent',
                transition: 'all 0.15s',
                opacity: locked ? 0.4 : 1,
                cursor: locked ? 'not-allowed' : 'pointer',
              }}
            >
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              <span style={{
                fontSize: 13, fontWeight: active ? 600 : 400,
                color: active ? 'var(--azure-light)' : 'var(--text-secondary)',
                fontFamily: active ? 'Sora' : 'DM Sans',
              }}>
                {item.label}
              </span>
              {locked && <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--text-muted)' }}>🔒</span>}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div style={{ padding: 14, borderTop: '1px solid var(--border)' }}>
        <button
          onClick={logout}
          style={{
            width: '100%', padding: '10px', borderRadius: 10,
            background: 'transparent', border: '1px solid var(--border)',
            color: 'var(--text-secondary)', fontSize: 13, cursor: 'pointer',
            fontFamily: 'DM Sans', transition: 'all 0.2s',
          }}
        >
          Sair da conta
        </button>
      </div>
    </>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--dark)' }}>
      {/* Mobile menu button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        style={{
          display: 'none',
          position: 'fixed', top: 14, left: 14, zIndex: 200,
          background: 'var(--surface-2)', border: '1px solid var(--border)',
          borderRadius: 12, width: 42, height: 42,
          alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', fontSize: 18,
        }}
        className="mobile-menu-btn"
        id="mobile-menu-btn"
      >
        {sidebarOpen ? '✕' : '☰'}
      </button>

      {/* Overlay */}
      <div
        className="sidebar-overlay"
        onClick={() => setSidebarOpen(false)}
        style={{
          display: sidebarOpen ? 'block' : 'none',
          position: 'fixed', inset: 0, zIndex: 99,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(2px)',
        }}
      />

      {/* SIDEBAR */}
      <aside
        className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}
        style={{
          width: 240, flexShrink: 0,
          background: 'var(--dark-2)',
          borderRight: '1px solid var(--border)',
          display: 'flex', flexDirection: 'column',
          position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 100,
        }}
      >
        <SidebarContent />
      </aside>

      {/* MAIN */}
      <main
        className="dashboard-main"
        style={{ flex: 1, marginLeft: 240, minHeight: '100vh', background: 'var(--dark)' }}
      >
        <div className="dashboard-main-inner" style={{ padding: '32px 32px 48px', maxWidth: 1100 }}>
          {children}
        </div>
      </main>

      {/* JS for mobile btn visibility */}
      <style>{`
        @media (max-width: 768px) {
          #mobile-menu-btn { display: flex !important; }
          .sidebar-overlay.active { display: block !important; }
        }
      `}</style>
    </div>
  );
}
