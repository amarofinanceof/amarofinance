# Amaro Finance

Plataforma de gestão financeira pessoal com Open Finance e IA.

## Planos
- **Grátis** — R$ 0 · controle manual, 10 consultas IA/mês
- **Smart** — R$ 19,90/mês · 1 Open Finance + IA ilimitada + categorias personalizadas
- **Pro** — R$ 34,90/mês · Open Finance ilimitado + análise de investimentos (1 CPF)

## Tecnologias
- Next.js 16 + TypeScript
- Firebase (Auth + Firestore)
- Tailwind CSS
- Claude API (Amaro AI)

## Instalação

```bash
# 1. Instale as dependências
npm install

# 2. Configure o Firebase
cp .env.local.example .env.local
# Edite .env.local com suas credenciais

# 3. Rode localmente
npm run dev
# Acesse http://localhost:3000

# 4. Build para produção
npm run build
```

## Deploy no Vercel

1. Suba para o GitHub
2. Importe no vercel.com
3. Adicione as variáveis de ambiente (.env.local)
4. Deploy!

## Regras Firestore

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /transactions/{docId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && 
        request.auth.uid == request.resource.data.userId;
    }
  }
}
```
