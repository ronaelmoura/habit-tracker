# Habit Quest

Rastreador de hábitos gamificado: cada hábito marcado como feito no dia gera XP, sequências de dias consecutivos (streaks) são acompanhadas por hábito, e conquistas são desbloqueadas automaticamente conforme você progride.

## Funcionalidades

- Cadastro de hábitos com nome e emoji personalizados
- Marcar/desmarcar um hábito como concluído no dia (ganha ou perde 10 XP)
- Cálculo de sequência atual e sequência mais longa por hábito
- 8 conquistas com critérios distintos: primeiro hábito completado, sequências de 3/7/30 dias, 5 hábitos cadastrados simultaneamente, e marcos de XP (100/500/1000)
- Notificação ao desbloquear uma conquista nova
- Todo o progresso persiste no `localStorage` do navegador — sem backend, sem conta

## Como rodar localmente

Requer Node.js 18+.

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

## Stack

React 19 + TypeScript + Vite. Sem dependências externas de UI ou estado — toda a lógica de XP, streak e conquistas (`src/achievements.ts`, `src/useHabits.ts`) é código puro, sem bibliotecas.

## Limitações conhecidas

Projeto pequeno e propositalmente sem backend: os dados não sincronizam entre dispositivos e são perdidos se o `localStorage` do navegador for limpo. Não há testes automatizados.
