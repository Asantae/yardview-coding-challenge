import { useState } from 'react'
import type { CreateTaskPayload } from '../types'

interface Props {
  onCreate: (payload: CreateTaskPayload) => Promise<void>
}

export default function TaskForm({ onCreate }: Props) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    // Client-side title validation before hitting the API.
    if (!title.trim()) {
      setError('Title is required.')
      return
    }
    setError('')
    setSubmitting(true)

    try {
      await onCreate({
        title: title.trim(),
        description: description.trim() || null,
        dueDate: dueDate || null,
      })
      // Clear the form only after a successful create.
      setTitle('')
      setDescription('')
      setDueDate('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create task')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />
      <button type="submit" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add Task'}
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  )
}
