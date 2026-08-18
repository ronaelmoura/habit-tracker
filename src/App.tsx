import { useState } from 'react';
import { useHabits } from './useHabits';
import { ACHIEVEMENTS, currentStreak, toKey } from './achievements';
import './App.css';

const EMOJI_CHOICES = ['💪', '📖', '💧', '🧘', '🏃', '🥗', '😴', '🎯', '✍️', '🎸'];

function levelFromXp(xp: number) {
  const level = Math.floor(xp / 100) + 1;
  const into = xp % 100;
  return { level, into, next: 100 };
}

export default function App() {
  const { state, addHabit, removeHabit, toggleToday, newlyUnlocked, dismissUnlock } = useHabits();
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState(EMOJI_CHOICES[0]);
  const [showAchievements, setShowAchievements] = useState(false);

  const { level, into, next } = levelFromXp(state.xp);
  const todayKey = toKey(new Date());
  const unlockedAch = newlyUnlocked ? ACHIEVEMENTS.find((a) => a.id === newlyUnlocked) : null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    addHabit(trimmed, emoji);
    setName('');
  }

  return (
    <>
      <header className="header">
        <h1>🎮 Habit Quest</h1>
        <p className="subtitle">Transforme hábitos em progresso de verdade</p>
      </header>

      <section className="level-card">
        <div className="level-badge">Nível {level}</div>
        <div className="xp-bar">
          <div className="xp-fill" style={{ width: `${(into / next) * 100}%` }} />
        </div>
        <div className="xp-text">{into} / {next} XP · total {state.xp} XP</div>
        <button className="ach-toggle" onClick={() => setShowAchievements((v) => !v)}>
          🏅 Conquistas ({state.unlockedAchievements.length}/{ACHIEVEMENTS.length})
        </button>
      </section>

      {showAchievements && (
        <section className="achievements-grid">
          {ACHIEVEMENTS.map((a) => {
            const unlocked = state.unlockedAchievements.includes(a.id);
            return (
              <div key={a.id} className={`ach-card ${unlocked ? 'unlocked' : 'locked'}`}>
                <div className="ach-emoji">{unlocked ? a.emoji : '🔒'}</div>
                <div className="ach-title">{a.title}</div>
                <div className="ach-desc">{a.description}</div>
              </div>
            );
          })}
        </section>
      )}

      <form className="add-form" onSubmit={handleSubmit}>
        <div className="emoji-picker">
          {EMOJI_CHOICES.map((e) => (
            <button
              type="button"
              key={e}
              className={`emoji-choice ${emoji === e ? 'selected' : ''}`}
              onClick={() => setEmoji(e)}
            >
              {e}
            </button>
          ))}
        </div>
        <div className="add-row">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Novo hábito (ex: beber água)"
            maxLength={40}
          />
          <button type="submit" className="add-btn">Adicionar</button>
        </div>
      </form>

      <section className="habit-list">
        {state.habits.length === 0 && (
          <p className="empty">Nenhum hábito ainda. Adicione um acima para começar! 🚀</p>
        )}
        {state.habits.map((h) => {
          const done = h.completions.includes(todayKey);
          const streak = currentStreak(h);
          return (
            <div key={h.id} className={`habit-card ${done ? 'done' : ''}`}>
              <button className="habit-toggle" onClick={() => toggleToday(h.id)}>
                <span className="habit-emoji">{h.emoji}</span>
                <span className="habit-name">{h.name}</span>
              </button>
              <div className="habit-meta">
                {streak > 0 && <span className="streak">🔥 {streak}</span>}
                <span className="check">{done ? '✅' : '⬜'}</span>
                <button className="remove-btn" onClick={() => removeHabit(h.id)} title="Remover">
                  ×
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {unlockedAch && (
        <div className="toast" onClick={dismissUnlock}>
          <div className="toast-emoji">{unlockedAch.emoji}</div>
          <div>
            <div className="toast-title">Conquista desbloqueada!</div>
            <div className="toast-name">{unlockedAch.title}</div>
          </div>
        </div>
      )}
    </>
  );
}
