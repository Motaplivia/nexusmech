# NexoMech

CRM para oficinas mecânicas.

## Stack

- Next.js (App Router) + Turbopack
- React
- Tailwind CSS
- ESLint + Prettier
- Ícones: `lucide-react`

## Requisitos

- Node.js (recomendado: LTS)
- npm

## Como rodar localmente

Instale dependências e suba o servidor de desenvolvimento:

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Scripts

- `npm run dev`: desenvolvimento (Turbopack)
- `npm run build`: build de produção (Turbopack)
- `npm run start`: servidor de produção (precisa do build)
- `npm run lint`: ESLint
- `npm run prettier`: formata o projeto com Prettier

## Estrutura (resumo)

- `src/app/(public)`: páginas públicas (ex.: login/registro/landing)
- `src/app/(protected)`: área logada (rotas protegidas por perfil)
- `src/components`: componentes reutilizáveis
- `public`: assets estáticos

## Demonstração em vídeo

```md
[🎥 Assista à demonstração do NexoMech](/src/capturas/nexomech.mp4)
```

## Alias de import

O projeto suporta alias:

- `@/*` → `src/*` (configurado em `jsconfig.json`)

## Estilos

- O Tailwind é importado em `src/app/globals.css`.
- As cores principais ficam em variáveis CSS no `:root`.

