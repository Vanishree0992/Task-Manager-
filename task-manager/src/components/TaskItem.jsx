import { useEffect, useState } from 'react';

function formatTime(sec) {
  const h = String(Math.floor(sec / 3600)).padStart(2, '0');
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

export default function TaskItem({
  task,
  onUpdate,
  onDelete,
  onToggleDone,
  onToggleTimer,
  onResetTimer,
  onTick,
}) {
  const [isEditing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  useEffect(() => {
    if (!task.timerRunning) return;
    const id = setInterval(() => onTick(task.id), 1000);
    return () => clearInterval(id);
  }, [task.timerRunning, task.id, onTick]);

  function saveEdit() {
    if (draft.trim() && draft !== task.title) {
      onUpdate(task.id, { title: draft.trim() });
    }
    setEditing(false);
  }

  return (
    <li className="flex items-center justify-between p-3 rounded-xl border dark:border-gray-700 bg-white dark:bg-gray-800 shadow">
      <div className="flex items-center gap-3 flex-1">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggleDone(task.id)}
          className="h-5 w-5"
        />

        {isEditing ? (
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
            className="flex-1 px-2 py-1 rounded border dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
            autoFocus
          />
        ) : (
          <span className={`flex-1 ${task.done ? 'line-through opacity-60' : ''}`}>
            {task.title}
          </span>
        )}

        <span className="text-sm text-gray-600 dark:text-gray-400">
          ⏱ {formatTime(task.elapsedSec)}
        </span>
      </div>

      <div className="flex gap-2 ml-3">
        {isEditing ? (
          <button
            onClick={saveEdit}
            className="px-2 py-1 bg-green-600 text-white rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="px-2 py-1 bg-gray-200 dark:bg-gray-600 dark:text-gray-100 rounded"
          >
            Edit
          </button>
        )}
        <button
          onClick={() => onToggleTimer(task.id)}
          className="px-2 py-1 bg-blue-600 text-white rounded"
        >
          {task.timerRunning ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={() => onResetTimer(task.id)}
          className="px-2 py-1 bg-orange-600 text-white rounded"
        >
          Reset
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="px-2 py-1 bg-red-600 text-white rounded"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
