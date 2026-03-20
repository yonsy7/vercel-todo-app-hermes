import { useMemo, useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([
    { id: crypto.randomUUID(), text: 'Créer le repo GitHub', done: true },
    { id: crypto.randomUUID(), text: 'Déployer sur Vercel', done: false },
  ])
  const [newTask, setNewTask] = useState('')

  const remaining = useMemo(() => tasks.filter((task) => !task.done).length, [tasks])

  function addTask(event) {
    event.preventDefault()
    const text = newTask.trim()
    if (!text) return

    setTasks((current) => [
      { id: crypto.randomUUID(), text, done: false },
      ...current,
    ])
    setNewTask('')
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    )
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  return (
    <main className="todo-app">
      <h1>Todo App</h1>
      <p className="subtitle">Simple, rapide, et prête pour Vercel.</p>

      <form onSubmit={addTask} className="task-form">
        <input
          type="text"
          placeholder="Ajouter une tâche..."
          value={newTask}
          onChange={(event) => setNewTask(event.target.value)}
        />
        <button type="submit">Ajouter</button>
      </form>

      <div className="stats">{remaining} tâche(s) restante(s)</div>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={task.done ? 'done' : ''}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />
              <span>{task.text}</span>
            </label>
            <button
              className="delete"
              type="button"
              onClick={() => deleteTask(task.id)}
              aria-label={`Supprimer ${task.text}`}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
