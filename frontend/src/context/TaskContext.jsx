import { createContext, useContext, useState } from 'react'
import { taskAPI } from '../services/api'
import toast from 'react-hot-toast'

const TaskContext = createContext()

export const useTask = () => {
  const context = useContext(TaskContext)
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider')
  }
  return context
}

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState({ docs: [], totalDocs: 0, totalPages: 0 })
  const [loading, setLoading] = useState(false)
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
    highPriority: 0,
    mediumPriority: 0,
    lowPriority: 0,
    overdue: 0
  })

  const fetchTasks = async (params = {}) => {
    try {
      setLoading(true)
      const response = await taskAPI.getAllTasks(params)
      const data = response.data.data
      setTasks(data)
      return data
    } catch (error) {
      console.error('Fetch tasks error:', error)
      const message = error.response?.data?.message || 'Failed to fetch tasks'
      toast.error(message)
      // Return empty structure on error
      const emptyData = { docs: [], totalDocs: 0, totalPages: 0, page: 1 }
      setTasks(emptyData)
      return emptyData
    } finally {
      setLoading(false)
    }
  }

  const fetchMyTasks = async (params = {}) => {
    try {
      setLoading(true)
      const response = await taskAPI.getMyTasks(params)
      const data = response.data.data
      setTasks(data)
      return data
    } catch (error) {
      console.error('Fetch my tasks error:', error)
      const message = error.response?.data?.message || 'Failed to fetch tasks'
      toast.error(message)
      // Return empty structure on error
      const emptyData = { docs: [], totalDocs: 0, totalPages: 0, page: 1 }
      setTasks(emptyData)
      return emptyData
    } finally {
      setLoading(false)
    }
  }

  const createTask = async (taskData) => {
    try {
      const response = await taskAPI.createTask(taskData)
      toast.success('Task created successfully!')
      return { success: true, data: response.data.data }
    } catch (error) {
      console.error('Create task error:', error)
      const message = error.response?.data?.message || 'Failed to create task'
      toast.error(message)
      return { success: false, message }
    }
  }

  const updateTask = async (taskId, taskData) => {
    try {
      const response = await taskAPI.updateTask(taskId, taskData)
      toast.success('Task updated successfully!')
      return { success: true, data: response.data.data }
    } catch (error) {
      console.error('Update task error:', error)
      const message = error.response?.data?.message || 'Failed to update task'
      toast.error(message)
      return { success: false, message }
    }
  }

  const deleteTask = async (taskId) => {
    try {
      await taskAPI.deleteTask(taskId)
      setTasks(prev => {
        if (prev.docs) {
          return { ...prev, docs: prev.docs.filter(task => task._id !== taskId) }
        }
        return prev.filter ? prev.filter(task => task._id !== taskId) : prev
      })
      toast.success('Task deleted successfully!')
      return { success: true }
    } catch (error) {
      console.error('Delete task error:', error)
      const message = error.response?.data?.message || 'Failed to delete task'
      toast.error(message)
      return { success: false, message }
    }
  }

  const updateTaskStatus = async (taskId, status) => {
    try {
      const response = await taskAPI.updateTaskStatus(taskId, status)
      toast.success('Task status updated successfully!')
      return { success: true, data: response.data.data }
    } catch (error) {
      console.error('Update task status error:', error)
      const message = error.response?.data?.message || 'Failed to update task status'
      toast.error(message)
      return { success: false, message }
    }
  }

  const fetchTaskStats = async () => {
    try {
      const response = await taskAPI.getTaskStats()
      setStats(response.data.data)
      return response.data.data
    } catch (error) {
      console.error('Fetch task stats error:', error)
      // Set default stats on error
      const defaultStats = {
        total: 0,
        pending: 0,
        inProgress: 0,
        completed: 0,
        highPriority: 0,
        mediumPriority: 0,
        lowPriority: 0,
        overdue: 0
      }
      setStats(defaultStats)
      return defaultStats
    }
  }

  const value = {
    tasks,
    loading,
    stats,
    fetchTasks,
    fetchMyTasks,
    createTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
    fetchTaskStats
  }

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  )
}