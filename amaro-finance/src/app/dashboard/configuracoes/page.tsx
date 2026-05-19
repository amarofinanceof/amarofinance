'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getUserCustomCategories, saveCustomCategories } from '@/lib/firestore';
import { CustomCategory } from '@/types';
import Link from 'next/link';

const PLAN_INFO: Record<string, { name: string; color: string; price: string }> = {
  free:  { name: 'Grátis', color: '#8896B3', price: 'R$ 0/mês' },
  smart: { name: 'Smart',  color: '#0066FF', price: 'R$ 19,90/mês' },
  pro:   { name: 'Pro',    color: '#00C896', price: 'R$ 34,90/mês' },
};

const EMOJI_SUGGESTIONS = ['🏖️','✈️','🎵','💊','🐕','🎓','⚽','🎮','🛒','🔧','💄','🍕','☕','🏋️','📱','🎁','🌿','🐱','🎨','🎯'];
const COLOR_SUGGESTIONS  = ['#FF6B6B','#4ECDC4','#45B7D1','#96CEB4','#FFEAA7','#DDA0DD','#98D8C8','#FFB347','#87CEEB','#F08080','#90EE90','#DEB887'];

export default function ConfiguracoesPage() {
  const { user, logout } = useAuth();
  const [customCats, setCustomCats] = useState<CustomCategory[]>([]);
  const [saving, setSaving]         = useState(false);
  const [savedOk, setSavedOk]       = useState(false);
  const [showNewForm, setShowNewForm] = useState(false);
  const [newLabel, setNewLabel]     = useState('');
  const [newIcon,  setNewIcon]      = useState('📦');
  const [newColor, setNewColor]     = useState('#8896B3');

  useEffect(() => {
    if (user) getUserCustomCategories(user.uid).then(setCustomCats);
  }, [user]);

  const addCategory = async () => {
    if (!newLabel.trim() || !user) return;
    const newCat: CustomCategory = { id: `custom_${Date.now()}`, label: newLabel.trim(), icon: newIcon, color: newColor };
    const updated = [...customCats, newCat];
    setSaving(true);
    await saveCustomCategories(user.uid, updated);
    setCustomCats(updated);
    setNewLabel(''); setNewIcon('📦'); setNewColor('#8896B3');
    setShowNewForm(false); setSaving(false);
    setSavedOk(true); setTimeout(() => setSavedOk(false), 2500);
  };

  const removeCategory = async (id: string) => {
    if (!user || !confirm('Excluir esta categoria?')) return;
    const updated = customCats.filter(c => c.id !== id);
    await saveCustomCategories(user.uid, updated);
    setCustomCats(updated);
  };

  const plan = PLAN_INFO[user?.plan ?? 'free'];

  return (
    <div style={{ maxWidth: 680 }}>
      <h1 style={{ fontFamily: 'Sora', fontSize: 24, fontWeight: 800, marginBottom: 4 }}>Configurações</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 28 }}>Gerencie sua conta e preferências</p>

      {/* Profile */}
      <div className="glass-card" style={{ padding: '24px', marginBottom: 18 }}>
        <h2 style={{ fontFamily: 'Sora', fontSize: 15, fontWeight: 700, marginBottom: 18 }}>Perfil</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 54, height: 54, borderRadius: '50%', background: 'linear-gradient(135deg, var(--azure), var(--emerald))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Sora', fontWeight: 800, fontSize: 22, color: 'white', flexShrink: 0 }}>
            {user?.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 16 }}>{user?.name}</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{user?.email}</div>
            {user?.cpf && <div style={{ color: 'var(--text-muted)', fontSize: 12, marginTop: 2 }}>CPF: {user.cpf}</div>}
          </div>
        </div>
      </div>

      {/* Plan */}
      <div className="glass-card" style={{ padding: '24px', marginBottom: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontFamily: 'Sora', fontSize: 15, fontWeight: 700, marginBottom: 8 }}>Plano atual</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ padding: '4px 14px', borderRadius: 999, background: `${plan.color}20`, color: plan.color, fontFamily: 'Sora', fontWeight: 700, fontSize: 14, border: `1px solid ${plan.color}40` }}>
                {plan.name}
              </span>
              <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>{plan.price}</span>
            </div>
          </div>
          <Link href="/planos" style={{ padding: '10px 20px', borderRadius: 11, textDecoration: 'none', background: 'linear-gradient(135deg, #1A6FFF, #0047CC)', color: 'white', fontFamily: 'Sora', fontWeight: 700, fontSize: 13 }}>
            {user?.plan === 'pro' ? 'Ver planos' : 'Fazer upgrade'}
          </Link>
        </div>
      </div>

      {/* Custom Categories */}
      <div className="glass-card" style={{ padding: '24px', marginBottom: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <div>
            <h2 style={{ fontFamily: 'Sora', fontSize: 15, fontWeight: 700, marginBottom: 3 }}>Categorias personalizadas</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Crie categorias próprias além das 10 padrão</p>
          </div>
          {savedOk && <span style={{ color: 'var(--emerald)', fontSize: 13, fontWeight: 600 }}>✓ Salvo!</span>}
          <button onClick={() => setShowNewForm(!showNewForm)} style={{
            padding: '9px 18px', borderRadius: 11, border: 'none', cursor: 'pointer',
            background: showNewForm ? 'var(--dark-4)' : 'linear-gradient(135deg, #1A6FFF, #0047CC)',
            color: 'white', fontFamily: 'Sora', fontWeight: 700, fontSize: 13,
          }}>
            {showNewForm ? 'Cancelar' : '+ Nova categoria'}
          </button>
        </div>

        {showNewForm && (
          <div style={{ background: 'var(--dark-4)', borderRadius: 14, padding: '20px', marginBottom: 18, border: '1px solid rgba(0,102,255,0.2)' }}>
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase' }}>Nome</label>
              <input className="input-field" placeholder="Ex: Pet, Viagens, Streaming..." value={newLabel} onChange={e => setNewLabel(e.target.value)} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16 }}>
              <div>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8, textTransform: 'uppercase' }}>Ícone</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
                  {EMOJI_SUGGESTIONS.map(e => (
                    <button key={e} onClick={() => setNewIcon(e)} style={{ width: 34, height: 34, borderRadius: 8, border: newIcon === e ? '2px solid var(--azure)' : '1px solid var(--border)', background: newIcon === e ? 'rgba(0,102,255,0.15)' : 'var(--surface)', cursor: 'pointer', fontSize: 18 }}>
                      {e}
                    </button>
                  ))}
                </div>
                <input className="input-field" value={newIcon} onChange={e => setNewIcon(e.target.value)} placeholder="Ou cole um emoji" style={{ fontSize: 18 }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8, textTransform: 'uppercase' }}>Cor</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
                  {COLOR_SUGGESTIONS.map(c => (
                    <button key={c} onClick={() => setNewColor(c)} style={{ width: 28, height: 28, borderRadius: '50%', background: c, cursor: 'pointer', border: newColor === c ? '3px solid white' : '2px solid transparent', outline: newColor === c ? `2px solid ${c}` : 'none' }} />
                  ))}
                </div>
                <input type="color" value={newColor} onChange={e => setNewColor(e.target.value)} style={{ width: '100%', height: 38, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', cursor: 'pointer', padding: 2 }} />
              </div>
            </div>
            {/* Preview */}
            {newLabel && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Preview:</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 13px', background: 'var(--surface)', borderRadius: 10, border: `1px solid ${newColor}40` }}>
                  <span style={{ fontSize: 18 }}>{newIcon}</span>
                  <span style={{ fontSize: 13, fontWeight: 500, color: newColor }}>{newLabel}</span>
                </div>
              </div>
            )}
            <button onClick={addCategory} disabled={!newLabel.trim() || saving} style={{
              padding: '10px 24px', borderRadius: 11, border: 'none', cursor: newLabel.trim() ? 'pointer' : 'not-allowed',
              background: newLabel.trim() ? 'linear-gradient(135deg, #1A6FFF, #0047CC)' : 'var(--surface-2)',
              color: 'white', fontFamily: 'Sora', fontWeight: 700, fontSize: 14,
            }}>
              {saving ? 'Salvando...' : 'Criar categoria'}
            </button>
          </div>
        )}

        {customCats.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: 13, textAlign: 'center', padding: '16px 0' }}>
            Nenhuma categoria personalizada ainda. Crie a primeira!
          </p>
        ) : (
          customCats.map(cat => (
            <div key={cat.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: `${cat.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>
                {cat.icon}
              </div>
              <span style={{ flex: 1, fontWeight: 500, fontSize: 14 }}>{cat.label}</span>
              <div style={{ width: 13, height: 13, borderRadius: '50%', background: cat.color, flexShrink: 0 }} />
              <button onClick={() => removeCategory(cat.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 16, padding: '4px 8px', borderRadius: 6 }}>🗑</button>
            </div>
          ))
        )}
      </div>

      {/* Danger zone */}
      <div className="glass-card" style={{ padding: '24px', border: '1px solid rgba(255,107,107,0.2)' }}>
        <h2 style={{ fontFamily: 'Sora', fontSize: 15, fontWeight: 700, marginBottom: 14, color: '#FF8080' }}>Zona de perigo</h2>
        <button onClick={logout} style={{ padding: '10px 22px', borderRadius: 11, background: 'rgba(255,107,107,0.1)', border: '1px solid rgba(255,107,107,0.3)', color: '#FF8080', fontFamily: 'Sora', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
          Sair da conta
        </button>
      </div>
    </div>
  );
}
