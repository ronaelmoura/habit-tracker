# 🎮 Habit Quest

Um rastreador de hábitos gamificado feito com React + TypeScript + Vite. Cada hábito concluído
rende XP, sobe de nível e desbloqueia conquistas — tudo salvo localmente no navegador
(`localStorage`), sem backend.

## Funcionalidades

- Adicione hábitos com nome e emoji personalizados
- Marque hábitos como concluídos no dia e acompanhe sua sequência (streak) 🔥
- Ganhe XP por conclusão e suba de nível
- Desbloqueie conquistas conforme progride
- Estado persistido no `localStorage` do navegador

## Rodando localmente

```bash
npm install
npm run dev
```

Abra o endereço exibido pelo Vite (geralmente `http://localhost:5173`).

## Scripts disponíveis

- `npm run dev` — inicia o servidor de desenvolvimento
- `npm run build` — verifica os tipos e gera o build de produção
- `npm run lint` — roda o Oxlint
- `npm run preview` — pré-visualiza o build de produção

## Stack

- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Oxlint](https://oxc.rs/) para lint
