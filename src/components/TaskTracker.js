import { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'react-practice-tasks';
const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

const starterTasks = [
  { id: 'starter-1', title: 'Review the component structure', completed: true },
  { id: 'starter-2', title: 'Add a task with the form above', completed: false },
  { id: 'starter-3', title: 'Try the Active and Completed filters', completed: false },
];

function loadTasks() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return starterTasks;
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return starterTasks;
    return parsed.filter(
      (task) =>
        task &&
        typeof task.id === 'string' &&
        typeof task.title === 'string' &&
        typeof task.completed === 'boolean'
    );
  } catch {
    return starterTasks;
  }
}

/**
 * Accessible task tracker practice component.
 * Demonstrates controlled forms, derived state with useMemo,
 * localStorage persistence, and keyboard/screen-reader friendly controls.
 */
function TaskTracker() {
  const [tasks, setTasks] = useState(loadTasks);
  const [draft, setDraft] = useState('');
  const [filter, setFilter] = useState('all');
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Storage can be unavailable (private mode); the tracker still works in memory.
    }
  }, [tasks]);

  const visibleTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((task) => !task.completed);
    if (filter === 'completed') return tasks.filter((task) => task.completed);
    return tasks;
  }, [tasks, filter]);

  const activeCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.length - activeCount;

  function handleSubmit(event) {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setTasks((current) => [
      { id: `${Date.now()}-${current.length}`, title, completed: false },
      ...current,
    ]);
    setDraft('');
    setFilter('all');
    setAnnouncement(`Task added: ${title}`);
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function deleteTask(task) {
    setTasks((current) => current.filter((item) => item.id !== task.id));
    setAnnouncement(`Task deleted: ${task.title}`);
  }

  function clearCompleted() {
    setTasks((current) => current.filter((task) => !task.completed));
    setAnnouncement('Completed tasks cleared.');
  }

  return (
    <section className="task-tracker" aria-labelledby="task-tracker-heading">
      <div className="task-tracker__header">
        <div>
          <p className="task-tracker__eyebrow">React practice project</p>
          <h1 id="task-tracker-heading">Task Tracker</h1>
          <p className="task-tracker__summary">
            {activeCount} active · {completedCount} completed
          </p>
        </div>
      </div>

      <form className="task-tracker__form" onSubmit={handleSubmit}>
        <label htmlFor="new-task">New task</label>
        <div className="task-tracker__form-row">
          <input
            id="new-task"
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="e.g. Practise useEffect cleanup"
            autoComplete="off"
          />
          <button type="submit" disabled={!draft.trim()}>
            Add task
          </button>
        </div>
      </form>

      <div className="task-tracker__toolbar">
        <div className="task-tracker__filters" role="group" aria-label="Filter tasks">
          {FILTERS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              className={filter === value ? 'is-active' : undefined}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="task-tracker__clear"
          onClick={clearCompleted}
          disabled={completedCount === 0}
        >
          Clear completed
        </button>
      </div>

      {visibleTasks.length === 0 ? (
        <p className="task-tracker__empty">
          {filter === 'completed'
            ? 'No completed tasks yet. Tick a task to see it here.'
            : filter === 'active'
              ? 'Nothing active right now. Add a task to get started.'
              : 'No tasks yet. Add your first task above.'}
        </p>
      ) : (
        <ul className="task-tracker__list">
          {visibleTasks.map((task) => (
            <li key={task.id} className={task.completed ? 'is-completed' : undefined}>
              <label>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />
                <span>{task.title}</span>
              </label>
              <button
                type="button"
                onClick={() => deleteTask(task)}
                aria-label={`Delete task: ${task.title}`}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>
    </section>
  );
}

export default TaskTracker;
