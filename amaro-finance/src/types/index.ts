export interface User {
  uid: string;
  email: string;
  name: string;
  cpf?: string;
  plan: 'free' | 'smart' | 'pro';
  createdAt?: Date;
  customCategories?: CustomCategory[];
}

export interface CustomCategory {
  id: string;
  label: string;
  icon: string;
  color: string;
}

export interface Transaction {
  id: string;
  userId: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string; // string to allow custom categories
  date: Date;
  createdAt: Date;
}

export type BuiltinCategory =
  | 'alimentacao'
  | 'transporte'
  | 'moradia'
  | 'saude'
  | 'educacao'
  | 'lazer'
  | 'vestuario'
  | 'investimentos'
  | 'salario'
  | 'outros';

export type Category = BuiltinCategory | string;

export interface SectorAnalysis {
  category: string;
  label: string;
  total: number;
  percentage: number;
  color: string;
  icon: string;
  trend: 'up' | 'down' | 'stable';
  trendPercent: number;
}

export interface Investment {
  id: string;
  ticker: string;
  type: 'acao' | 'fii' | 'renda_fixa_pre' | 'renda_fixa_pos';
  name: string;
  score: number;
  dy?: number;
  pvp?: number;
  p_l?: number;
  risk: 'baixo' | 'medio' | 'alto';
  liquidity: 'alta' | 'media' | 'baixa';
  analysis: string;
}

export interface Plan {
  id: 'free' | 'smart' | 'pro';
  name: string;
  price: number | null;
  features: string[];
  openFinance: number;
  aiConsults: number;
  highlighted?: boolean;
}
