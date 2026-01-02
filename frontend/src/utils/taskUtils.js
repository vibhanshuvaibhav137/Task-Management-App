import { PRIORITY_LEVELS, TASK_STATUS } from './constants'

export const getPriorityColor = (priority) => {
  switch (priority) {
    case PRIORITY_LEVELS.HIGH:
      return 'text-red-600 bg-red-100 border-red-200'
    case PRIORITY_LEVELS.MEDIUM:
      return 'text-yellow-600 bg-yellow-100 border-yellow-200'
    case PRIORITY_LEVELS.LOW:
      return 'text-green-600 bg-green-100 border-green-200'
    default:
      return 'text-gray-600 bg-gray-100 border-gray-200'
  }
}

export const getStatusColor = (status) => {
  switch (status) {
    case TASK_STATUS.COMPLETED:
      return 'text-green-600 bg-green-100 border-green-200'
    case TASK_STATUS.IN_PROGRESS:
      return 'text-blue-600 bg-blue-100 border-blue-200'
    case TASK_STATUS.PENDING:
      return 'text-gray-600 bg-gray-100 border-gray-200'
    default:
      return 'text-gray-600 bg-gray-100 border-gray-200'
  }
}

export const getPriorityWeight = (priority) => {
  switch (priority) {
    case PRIORITY_LEVELS.HIGH:
      return 3
    case PRIORITY_LEVELS.MEDIUM:
      return 2
    case PRIORITY_LEVELS.LOW:
      return 1
    default:
      return 0
  }
}

export const sortTasksByPriority = (tasks, order = 'desc') => {
  return [...tasks].sort((a, b) => {
    const weightA = getPriorityWeight(a.priority)
    const weightB = getPriorityWeight(b.priority)
    
    if (order === 'desc') {
      return weightB - weightA
    } else {
      return weightA - weightB
    }
  })
}

export const filterTasksByStatus = (tasks, status) => {
  if (!status || status === 'all') return tasks
  return tasks.filter(task => task.status === status)
}

export const filterTasksByPriority = (tasks, priority) => {
  if (!priority || priority === 'all') return tasks
  return tasks.filter(task => task.priority === priority)
}

export const searchTasks = (tasks, query) => {
  if (!query.trim()) return tasks
  
  const searchTerm = query.toLowerCase()
  return tasks.filter(task =>
    task.title.toLowerCase().includes(searchTerm) ||
    task.description.toLowerCase().includes(searchTerm) ||
    task.assignedTo.fullName.toLowerCase().includes(searchTerm)
  )
}

export const getTaskStats = (tasks) => {
  const stats = {
    total: tasks.length,
    pending: 0,
    inProgress: 0,
    completed: 0,
    overdue: 0,
    high: 0,
    medium: 0,
    low: 0
  }

  tasks.forEach(task => {
    // Count by status
    switch (task.status) {
      case TASK_STATUS.PENDING:
        stats.pending++
        break
      case TASK_STATUS.IN_PROGRESS:
        stats.inProgress++
        break
      case TASK_STATUS.COMPLETED:
        stats.completed++
        break
    }

    // Count by priority
    switch (task.priority) {
      case PRIORITY_LEVELS.HIGH:
        stats.high++
        break
      case PRIORITY_LEVELS.MEDIUM:
        stats.medium++
        break
      case PRIORITY_LEVELS.LOW:
        stats.low++
        break
    }

    // Count overdue
    if (task.status !== TASK_STATUS.COMPLETED && new Date(task.dueDate) < new Date()) {
      stats.overdue++
    }
  })

  return stats
}