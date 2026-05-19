import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
  Timestamp,
  doc,
  updateDoc,
  deleteDoc,
  getDoc,
  setDoc,
} from 'firebase/firestore';
import { db } from './firebase';
import { Transaction, CustomCategory } from '@/types';

// ── BUILTIN CATEGORIES ───────────────────────────────────────────
export const BUILTIN_LABELS: Record<string, string> = {
  alimentacao: 'Alimentação',
  transporte:  'Transporte',
  moradia:     'Moradia',
  saude:       'Saúde',
  educacao:    'Educação',
  lazer:       'Lazer',
  vestuario:   'Vestuário',
  investimentos:'Investimentos',
  salario:     'Salário',
  outros:      'Outros',
};

export const BUILTIN_COLORS: Record<string, string> = {
  alimentacao:  '#FF6B6B',
  transporte:   '#4ECDC4',
  moradia:      '#45B7D1',
  saude:        '#96CEB4',
  educacao:     '#FFEAA7',
  lazer:        '#DDA0DD',
  vestuario:    '#98D8C8',
  investimentos:'#00C896',
  salario:      '#0066FF',
  outros:       '#8896B3',
};

export const BUILTIN_ICONS: Record<string, string> = {
  alimentacao:  '🍽️',
  transporte:   '🚗',
  moradia:      '🏠',
  saude:        '❤️',
  educacao:     '📚',
  lazer:        '🎮',
  vestuario:    '👕',
  investimentos:'📈',
  salario:      '💰',
  outros:       '📦',
};

// For backward compat
export const CATEGORY_LABELS  = BUILTIN_LABELS;
export const CATEGORY_COLORS  = BUILTIN_COLORS;
export const CATEGORY_ICONS   = BUILTIN_ICONS;

// ── CUSTOM CATEGORIES ─────────────────────────────────────────────
export async function getUserCustomCategories(userId: string): Promise<CustomCategory[]> {
  try {
    const ref = doc(db, 'users', userId);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data().customCategories ?? [];
    }
    return [];
  } catch { return []; }
}

export async function saveCustomCategories(userId: string, cats: CustomCategory[]) {
  const ref = doc(db, 'users', userId);
  await updateDoc(ref, { customCategories: cats });
}

// ── TRANSACTIONS ──────────────────────────────────────────────────
export async function addTransaction(
  userId: string,
  data: Omit<Transaction, 'id' | 'userId' | 'createdAt'>
) {
  return addDoc(collection(db, 'transactions'), {
    ...data,
    userId,
    date: Timestamp.fromDate(new Date(data.date)),
    createdAt: serverTimestamp(),
  });
}

export async function getUserTransactions(userId: string): Promise<Transaction[]> {
  const q = query(
    collection(db, 'transactions'),
    where('userId', '==', userId),
    orderBy('date', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
    date:      (d.data().date      as Timestamp).toDate(),
    createdAt: (d.data().createdAt as Timestamp)?.toDate() ?? new Date(),
  })) as Transaction[];
}

export async function deleteTransaction(id: string) {
  return deleteDoc(doc(db, 'transactions', id));
}

export async function updateTransaction(id: string, data: Partial<Transaction>) {
  return updateDoc(doc(db, 'transactions', id), data);
}

// ── SECTOR ANALYSIS ───────────────────────────────────────────────
export function buildSectorAnalysis(
  transactions: Transaction[],
  customCats: CustomCategory[] = []
) {
  const expenses = transactions.filter((t) => t.type === 'expense');
  const totalExpense = expenses.reduce((s, t) => s + t.amount, 0);

  const byCat = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] ?? 0) + t.amount;
    return acc;
  }, {} as Record<string, number>);

  const customMap: Record<string, CustomCategory> = {};
  customCats.forEach((c) => { customMap[c.id] = c; });

  return Object.entries(byCat)
    .map(([cat, total]) => {
      const custom = customMap[cat];
      return {
        category:   cat,
        label:      custom?.label ?? BUILTIN_LABELS[cat] ?? cat,
        total,
        percentage: totalExpense > 0 ? Math.round((total / totalExpense) * 100) : 0,
        color:      custom?.color ?? BUILTIN_COLORS[cat] ?? '#8896B3',
        icon:       custom?.icon  ?? BUILTIN_ICONS[cat]  ?? '📦',
      };
    })
    .sort((a, b) => b.total - a.total);
}

// ── USER DOC ──────────────────────────────────────────────────────
export async function getUserDoc(userId: string) {
  const ref = doc(db, 'users', userId);
  const snap = await getDoc(ref);
  return snap.exists() ? snap.data() : null;
}
