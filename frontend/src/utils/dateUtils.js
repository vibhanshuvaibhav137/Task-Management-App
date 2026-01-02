import { format, formatDistance, isAfter, isBefore, parseISO } from 'date-fns'

export const formatDate = (date, formatString = 'MMM dd, yyyy') => {
  if (!date) return ''
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return format(dateObj, formatString)
}

export const formatDateTime = (date) => {
  if (!date) return ''
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return format(dateObj, 'MMM dd, yyyy \'at\' h:mm a')
}

export const getTimeAgo = (date) => {
  if (!date) return ''
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return formatDistance(dateObj, new Date(), { addSuffix: true })
}

export const isOverdue = (dueDate, status = 'pending') => {
  if (status === 'completed') return false
  if (!dueDate) return false
  const dateObj = typeof dueDate === 'string' ? parseISO(dueDate) : dueDate
  return isBefore(dateObj, new Date())
}

export const getDaysUntilDue = (dueDate) => {
  if (!dueDate) return null
  const dateObj = typeof dueDate === 'string' ? parseISO(dueDate) : dueDate
  const today = new Date()
  const diffTime = dateObj.getTime() - today.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

export const sortByDate = (tasks, field = 'createdAt', order = 'desc') => {
  return [...tasks].sort((a, b) => {
    const dateA = new Date(a[field])
    const dateB = new Date(b[field])
    
    if (order === 'desc') {
      return dateB - dateA
    } else {
      return dateA - dateB
    }
  })
}