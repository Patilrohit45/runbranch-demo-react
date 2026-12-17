import { useEffect, useState } from 'react';
import './App.css';

const MODES = {
  work: { label: 'Focus Time', duration: 25 * 60 },
  shortBreak: { label: 'Short Break', duration: 5 * 60 },
  longBreak: { label: 'Long Break', duration: 15 * 60 },
};

export default function App() {
  const [mode, setMode] = useState('work');
  const [timeLeft, setTimeLeft] = useState(MODES.work.duration);
  const [isRunning, setIsRunning] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(0);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    setTimeLeft(MODES[mode].duration);
    setIsRunning(false);
  }, [mode]);

  useEffect(() => {
    let timer = null;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      if (mode === 'work') {
        setCompletedSessions((prev) => prev + 1);
      }
    }
    return () => clearInterval(timer);
  }, [isRunning, timeLeft, mode]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  function toggleTimer() {
    setIsRunning((prev) => !prev);
  }

  function resetTimer() {
    setIsRunning(false);
    setTimeLeft(MODES[mode].duration);
  }

  return (
    <div className="page">
      <main className="card">
        <header className="header">
          <div>
            <span className="badge">RUNBRANCH POMODORO</span>
            <h1>Focus Timer</h1>
          </div>
          <div className="stat">
            <strong>{completedSessions}</strong>
            <span>sessions done</span>
          </div>
        </header>

        <div className="modes">
          {Object.entries(MODES).map(([key, val]) => (
            <button
              key={key}
              type="button"
              className={mode === key ? 'active' : ''}
              onClick={() => setMode(key)}
            >
              {val.label}
            </button>
          ))}
        </div>

        <div className="timer-display">
          <div className="timer-clock">{formattedTime}</div>
          <div className="timer-label">{MODES[mode].label}</div>
        </div>

        <div className="controls">
          <button type="button" onClick={toggleTimer}>
            {isRunning ? 'Pause' : 'Start Focus'}
          </button>
          <button type="button" className="secondary" onClick={resetTimer}>
            Reset
          </button>
        </div>

        <div className="notes-section">
          <h3>Session Notes</h3>
          <textarea
            placeholder="What are you focusing on during this session?"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
      </main>
    </div>
  );
}
