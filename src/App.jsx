import { useEffect, useState } from 'react';
import './App.css';

const STORAGE_KEY = 'runbranch_demo_tasks_v1';

const INITIAL_TASKS = [
  { id: 1, title: 'Connect this repo to Runbranch mobile', done: true },
  { id: 2, title: 'Ask AI Agent to add priority badges', done: false },
  { id: 3, title: 'Review diff and push to a working branch', done: false },
];

function loadInitialTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_TASKS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_TASKS;
  } catch {
    return INITIAL_TASKS;
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadInitialTasks);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage errors in restricted webviews
    }
  }, [tasks]);

  const completedCount = tasks.filter((t) => t.done).length;
  const progress = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.done;
    if (filter === 'done') return t.done;
    return true;
  });

  function handleAdd(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    const nextId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setTasks((prev) => [{ id: nextId, title: trimmed, done: false }, ...prev]);
    setInput('');
  }

  function toggleTask(id) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function removeTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="page">
      <main className="card">
        <header className="header">
          <div>
            <span className="badge">RUNBRANCH DEMO</span>
            <h1>Sprint Tasks</h1>
          </div>
          <div className="stat">
            <strong>{progress}%</strong>
            <span>{completedCount}/{tasks.length} done</span>
          </div>
        </header>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <form className="composer" onSubmit={handleAdd}>
          <input
            type="text"
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit">Add</button>
        </form>

        <div className="filters">
          {['all', 'active', 'done'].map((tab) => (
            <button
              key={tab}
              type="button"
              className={filter === tab ? 'active' : ''}
              onClick={() => setFilter(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <ul className="task-list">
          {filteredTasks.length === 0 ? (
            <li className="empty">No tasks in this view.</li>
          ) : (
            filteredTasks.map((task) => (
              <li key={task.id} className={task.done ? 'done' : ''}>
                <label>
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span>{task.title}</span>
                </label>
                <button
                  type="button"
                  className="delete-btn"
                  aria-label="Delete task"
                  onClick={() => removeTask(task.id)}
                >
                  ×
                </button>
              </li>
            ))
          )}
        </ul>
      </main>
    </div>
  );
}
