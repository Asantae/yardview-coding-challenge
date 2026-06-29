import type {
  CreateTaskPayload,
  TaskItem,
  TaskStatus,
  UpdateTaskPayload,
} from '../types'

const BASE_URL = 'http://localhost:5006/tasks'

// Centralized fetch wrapper: throws a useful Error on any non-2xx response so
// callers can just try/catch. Pulls the API's { error } message when present.
async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })

  if (!res.ok) {
    let message = `Request failed (${res.status})`
    try {
      const body = await res.json()
      if (body?.error) message = body.error
    } catch {
      // response had no JSON body; keep the default message
    }
    throw new Error(message)
  }

  // 204 No Content has no body to parse.
  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}

export function getTasks(status?: TaskStatus | 'all'): Promise<TaskItem[]> {
  const query = status && status !== 'all' ? `?status=${status}` : ''
  return request<TaskItem[]>(`${BASE_URL}${query}`)
}

export function createTask(payload: CreateTaskPayload): Promise<TaskItem> {
  return request<TaskItem>(BASE_URL, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateTask(id: number, payload: UpdateTaskPayload): Promise<TaskItem> {
  return request<TaskItem>(`${BASE_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function deleteTask(id: number): Promise<void> {
  return request<void>(`${BASE_URL}/${id}`, { method: 'DELETE' })
}
