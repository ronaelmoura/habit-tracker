import { useEffect, useState } from 'react';
import type { AppState, Habit } from './types';
import { ACHIEVEMENTS, toKey } from './achievements';

const STORAGE_KEY = 'habit-tracker-state-v1';
const XP_PER_COMPLETION = 10;

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as AppState;
  } catch {
    // ignore corrupt storage
  }
  return { habits: [], xp: 0, unlockedAchievements: [] };
}

export function useHabits() {
  const [state, setState] = useState<AppState>(loadState);
  const [newlyUnlocked, setNewlyUnlocked] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  function evaluateAchievements(next: AppState): AppState {
    const unlockedNow = [...next.unlockedAchievements];
    let firstNew: string | null = null;
    for (const ach of ACHIEVEMENTS) {
      if (!unlockedNow.includes(ach.id) && ach.check(next.habits, next.xp)) {
        unlockedNow.push(ach.id);
        if (!firstNew) firstNew = ach.id;
      }
    }
    if (firstNew) setNewlyUnlocked(firstNew);
    return { ...next, unlockedAchievements: unlockedNow };
  }

  function addHabit(name: string, emoji: string) {
    const habit: Habit = {
      id: crypto.randomUUID(),
      name,
      emoji,
      createdAt: new Date().toISOString(),
      completions: [],
    };
    setState((prev) => evaluateAchievements({ ...prev, habits: [...prev.habits, habit] }));
  }

  function removeHabit(id: string) {
    setState((prev) => ({ ...prev, habits: prev.habits.filter((h) => h.id !== id) }));
  }

  function toggleToday(id: string) {
    const todayKey = toKey(new Date());
    setState((prev) => {
      const habits = prev.habits.map((h) => {
        if (h.id !== id) return h;
        const done = h.completions.includes(todayKey);
        const completions = done
          ? h.completions.filter((d) => d !== todayKey)
          : [...h.completions, todayKey];
        return { ...h, completions };
      });
      const habit = prev.habits.find((h) => h.id === id);
      const wasDone = habit?.completions.includes(todayKey) ?? false;
      const xp = prev.xp + (wasDone ? -XP_PER_COMPLETION : XP_PER_COMPLETION);
      return evaluateAchievements({ ...prev, habits, xp: Math.max(0, xp) });
    });
  }

  function dismissUnlock() {
    setNewlyUnlocked(null);
  }

  return { state, addHabit, removeHabit, toggleToday, newlyUnlocked, dismissUnlock };
}
