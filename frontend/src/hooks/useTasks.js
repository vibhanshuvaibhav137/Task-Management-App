import { useState, useEffect } from 'react'
import { useTask } from '../context/TaskContext'
import { useAuth } from '../context/AuthContext'

export const useTasks = (initialFilters = {}) => {
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
    ...initialFilters
  })
  const [currentPage, setCurrentPage] = useState(1)
  
  const { tasks, loading, fetchTasks, fetchMyTasks } = useTask()
  const { user } = useAuth()

  useEffect(() => {
    loadTasks()
  }, [currentPage, filters])

  const loadTasks = async (showMyTasks = false) => {
    const params = {
      page: currentPage,
      limit: 12,
      ...filters
    }

    if (showMyTasks) {
      await fetchMyTasks(params)
    } else {
      await fetchTasks(params)
    }
  }

  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
    setCurrentPage(1)
  }

  const resetFilters = () => {
    setFilters({
      search: '',
      status: '',
      priority: '',
      sortBy: 'createdAt',
      sortOrder: 'desc'
    })
    setCurrentPage(1)
  }

  return {
    tasks,
    loading,
    filters,
    currentPage,
    setCurrentPage,
    updateFilters,
    resetFilters,
    loadTasks
  }
}

export default useTasks