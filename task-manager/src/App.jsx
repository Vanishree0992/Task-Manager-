import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import ThemeToggle from './components/ThemeToggle';
import useLocalStorage from './hooks/useLocalStorage';

function createTask(title) {
  return {
    id: crypto.randomUUID(),
    title,
    done: false,
    elapsedSec: 0,
    timerRunning: false,
  };
}

export default function App() {
  const [tasks, setTasks] = useLocalStorage('tasks', []);

  const addTask = (title) => setTasks((prev) => [createTask(title), ...prev]);
  const updateTask = (id, patch) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  const deleteTask = (id) => setTasks((prev) => prev.filter((t) => t.id !== id));
  const toggleDone = (id) =>
    updateTask(id, { done: !tasks.find((t) => t.id === id)?.done });
  const toggleTimer = (id) =>
    updateTask(id, { timerRunning: !tasks.find((t) => t.id === id)?.timerRunning });
  const resetTimer = (id) => updateTask(id, { elapsedSec: 0, timerRunning: false });
  const tick = (id) =>
    updateTask(id, {
      elapsedSec: (tasks.find((t) => t.id === id)?.elapsedSec || 0) + 1,
    });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
      <header className="p-4 flex justify-between items-center border-b dark:border-gray-700">
        <h1 className="text-xl font-bold">Task Manager</h1>
        <ThemeToggle />
      </header>

      <main className="max-w-3xl mx-auto p-4 space-y-6">
        <section className="p-4 rounded-xl border dark:border-gray-700 bg-white dark:bg-gray-800 shadow">
          <TaskForm onAdd={addTask} />
        </section>

        <section className="p-4 rounded-xl border dark:border-gray-700 bg-white dark:bg-gray-800 shadow">
          <h2 className="text-lg font-semibold mb-3">Your Tasks ({tasks.length})</h2>
          <TaskList
            tasks={tasks}
            onUpdate={updateTask}
            onDelete={deleteTask}
            onToggleDone={toggleDone}
            onToggleTimer={toggleTimer}
            onResetTimer={resetTimer}
            onTick={tick}
          />
        </section>
      </main>

      <footer className="p-4 text-center text-sm text-gray-500 dark:text-gray-400">
        Built with React + Tailwind CLI
      </footer>
    </div>
  );
}
