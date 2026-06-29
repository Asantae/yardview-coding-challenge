import { useEffect, useState } from 'react'
import { createTask, deleteTask, getTasks, updateTask } from './api/tasks'
import type { CreateTaskPayload, TaskItem, TaskStatus } from './types'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

type Filter = 'all' | TaskStatus

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'todo', label: 'Todo' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
]

export default function App() {
  const [tasks, setTasks] = useState<TaskItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  // Reload whenever the active filter changes (status filtering happens server-side).
  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setError('')
      try {
        const data = await getTasks(filter)
        if (!cancelled) setTasks(data)
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load tasks')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [filter])

  async function handleCreate(payload: CreateTaskPayload) {
    const created = await createTask(payload)
    // Only show it in the current view if it matches the active filter.
    if (filter === 'all' || filter === created.status) {
      setTasks((prev) => [...prev, created])
    }
  }

  async function handleStatusChange(id: number, status: TaskStatus) {
    try {
      const updated = await updateTask(id, { status })
      setTasks((prev) =>
        // If we're filtering by status, drop tasks that no longer match.
        prev
          .map((t) => (t.id === id ? updated : t))
          .filter((t) => filter === 'all' || t.status === filter),
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update task')
    }
  }

  async function handleDelete(id: number) {
    if (!confirm('Delete this task?')) return
    try {
      await deleteTask(id)
      setTasks((prev) => prev.filter((t) => t.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete task')
    }
  }

  return (
    <main className="app">
      <h1>Task Manager</h1>

      <TaskForm onCreate={handleCreate} />

      <div className="filters">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={filter === f.value ? 'filter active' : 'filter'}
          >
            {f.label}
          </button>
        ))}
      </div>

      {error && <p className="error">{error}</p>}
      {loading ? (
        <p className="muted">Loading tasks...</p>
      ) : (
        <TaskList
          tasks={tasks}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      )}
    </main>
  )
}
