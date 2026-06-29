import type { TaskItem, TaskStatus } from '../types'
import TaskCard from './TaskCard'

interface Props {
  tasks: TaskItem[]
  onStatusChange: (id: number, status: TaskStatus) => void
  onDelete: (id: number) => void
}

export default function TaskList({ tasks, onStatusChange, onDelete }: Props) {
  if (tasks.length === 0) {
    return <p className="muted">No tasks yet.</p>
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
