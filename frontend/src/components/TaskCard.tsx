import type { TaskItem, TaskStatus } from '../types'

interface Props {
  task: TaskItem
  onStatusChange: (id: number, status: TaskStatus) => void
  onDelete: (id: number) => void
}

const STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: 'todo', label: 'Todo' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
]

function isOverdue(task: TaskItem): boolean {
  if (!task.dueDate || task.status === 'done') return false
  return new Date(task.dueDate) < new Date()
}

export default function TaskCard({ task, onStatusChange, onDelete }: Props) {
  const overdue = isOverdue(task)

  return (
    <li className={overdue ? 'task-card overdue' : 'task-card'}>
      <div className="task-main">
        <strong>{task.title}</strong>
        {task.description && <p className="task-desc">{task.description}</p>}
        {task.dueDate && (
          <p className="task-due">
            Due: {new Date(task.dueDate).toLocaleDateString()}
            {overdue && ' (overdue)'}
          </p>
        )}
      </div>

      <div className="task-actions">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <button className="delete" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </li>
  )
}
