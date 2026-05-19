import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Amaro Finance — Inteligência Financeira Real',
  description: 'Gestão financeira inteligente com IA, análise setorial de gastos, Open Finance e análise de investimentos.',
  keywords: 'finanças pessoais, open finance, controle de gastos, investimentos, IA financeira',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
