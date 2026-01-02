export const PRIORITY_LEVELS = {
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low'
}

export const TASK_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed'
}

export const PRIORITY_COLORS = {
  [PRIORITY_LEVELS.HIGH]: 'priority-high',
  [PRIORITY_LEVELS.MEDIUM]: 'priority-medium',
  [PRIORITY_LEVELS.LOW]: 'priority-low'
}

export const STATUS_COLORS = {
  [TASK_STATUS.PENDING]: 'status-pending',
  [TASK_STATUS.IN_PROGRESS]: 'status-in-progress',
  [TASK_STATUS.COMPLETED]: 'status-completed'
}

export const PRIORITY_OPTIONS = [
  { value: PRIORITY_LEVELS.HIGH, label: 'High Priority', color: 'text-red-600' },
  { value: PRIORITY_LEVELS.MEDIUM, label: 'Medium Priority', color: 'text-yellow-600' },
  { value: PRIORITY_LEVELS.LOW, label: 'Low Priority', color: 'text-green-600' }
]

export const STATUS_OPTIONS = [
  { value: TASK_STATUS.PENDING, label: 'Pending', color: 'text-gray-600' },
  { value: TASK_STATUS.IN_PROGRESS, label: 'In Progress', color: 'text-blue-600' },
  { value: TASK_STATUS.COMPLETED, label: 'Completed', color: 'text-green-600' }
]