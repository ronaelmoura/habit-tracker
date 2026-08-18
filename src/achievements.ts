import type { Achievement, Habit } from './types';

function longestStreak(habit: Habit): number {
  const days = [...new Set(habit.completions)].sort();
  let longest = 0;
  let current = 0;
  let prev: Date | null = null;

  for (const d of days) {
    const date = new Date(d);
    if (prev) {
      const diff = (date.getTime() - prev.getTime()) / 86400000;
      current = diff === 1 ? current + 1 : 1;
    } else {
      current = 1;
    }
    longest = Math.max(longest, current);
    prev = date;
  }
  return longest;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-step',
    title: 'Primeiro Passo',
    description: 'Complete um hábito pela primeira vez',
    emoji: '🌱',
    check: (habits) => habits.some((h) => h.completions.length >= 1),
  },
  {
    id: 'streak-3',
    title: 'Pegando Ritmo',
    description: 'Mantenha uma sequência de 3 dias em um hábito',
    emoji: '🔥',
    check: (habits) => habits.some((h) => longestStreak(h) >= 3),
  },
  {
    id: 'streak-7',
    title: 'Uma Semana Forte',
    description: 'Mantenha uma sequência de 7 dias em um hábito',
    emoji: '⚡',
    check: (habits) => habits.some((h) => longestStreak(h) >= 7),
  },
  {
    id: 'streak-30',
    title: 'Hábito de Vida',
    description: 'Mantenha uma sequência de 30 dias em um hábito',
    emoji: '🏆',
    check: (habits) => habits.some((h) => longestStreak(h) >= 30),
  },
  {
    id: 'collector',
    title: 'Colecionador',
    description: 'Tenha 5 hábitos cadastrados ao mesmo tempo',
    emoji: '📚',
    check: (habits) => habits.length >= 5,
  },
  {
    id: 'xp-100',
    title: 'Nível de Bronze',
    description: 'Acumule 100 XP',
    emoji: '🥉',
    check: (_habits, xp) => xp >= 100,
  },
  {
    id: 'xp-500',
    title: 'Nível de Prata',
    description: 'Acumule 500 XP',
    emoji: '🥈',
    check: (_habits, xp) => xp >= 500,
  },
  {
    id: 'xp-1000',
    title: 'Nível de Ouro',
    description: 'Acumule 1000 XP',
    emoji: '🥇',
    check: (_habits, xp) => xp >= 1000,
  },
];

export function currentStreak(habit: Habit): number {
  const days = new Set(habit.completions);
  let streak = 0;
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  // if today isn't done yet, streak counts up to yesterday
  const todayKey = toKey(cursor);
  if (!days.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (days.has(toKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function toKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export { longestStreak };
