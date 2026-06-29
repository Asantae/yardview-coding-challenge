export type TaskStatus = 'todo' | 'in_progress' | 'done'

export interface TaskItem {
  id: number
  title: string
  description: string | null
  status: TaskStatus
  createdAt: string
  dueDate: string | null
}

// Body shapes for create/update. Update is partial: only sent fields change.
export interface CreateTaskPayload {
  title: string
  description?: string | null
  dueDate?: string | null
}

export interface UpdateTaskPayload {
  title?: string
  description?: string | null
  status?: TaskStatus
  dueDate?: string | null
}
