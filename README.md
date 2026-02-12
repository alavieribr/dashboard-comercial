# Dashboard Comercial Sotreq

Dashboard de performance do departamento de vendas.

## Deploy no Vercel (Passo a Passo)

### Opção 1: Via GitHub (Recomendado)

1. Crie uma conta no GitHub (github.com) se não tiver
2. Crie um novo repositório
3. Faça upload de todos estes arquivos para o repositório
4. Acesse vercel.com e faça login com sua conta GitHub
5. Clique em "Add New Project"
6. Selecione o repositório do dashboard
7. Clique em "Deploy"
8. Aguarde ~2 minutos → seu link estará pronto!

### Opção 2: Via Vercel CLI

```bash
npm install -g vercel
cd dashboard-sotreq
npm install
vercel
```

## Desenvolvimento Local

```bash
npm install
npm run dev
```

Acesse http://localhost:5173

## Tecnologias

- React 18
- Vite 5
- Tailwind CSS
- Recharts
