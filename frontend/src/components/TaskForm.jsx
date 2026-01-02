import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { X, Info } from 'lucide-react'
import { taskAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { PRIORITY_OPTIONS } from '../utils/constants'

const TaskForm = ({ isOpen, onClose, onSubmit, task = null, loading = false }) => {
  const [users, setUsers] = useState([])
  const [loadingUsers, setLoadingUsers] = useState(false)
  const { user } = useAuth()
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm()

  useEffect(() => {
    if (isOpen) {
      fetchAssignableUsers()
      if (task) {
        reset({
          title: task.title,
          description: task.description,
          dueDate: new Date(task.dueDate).toISOString().split('T')[0],
          priority: task.priority,
          assignedTo: task.assignedTo._id
        })
      } else {
        reset({
          title: '',
          description: '',
          dueDate: '',
          priority: 'medium',
          assignedTo: user?._id || '' // Default to current user
        })
      }
    }
  }, [isOpen, task, reset, user])

  const fetchAssignableUsers = async () => {
    try {
      setLoadingUsers(true)
      const response = await taskAPI.getAssignableUsers()
      setUsers(response.data.data)
    } catch (error) {
      console.error('Failed to fetch assignable users:', error)
    } finally {
      setLoadingUsers(false)
    }
  }

  const handleFormSubmit = (data) => {
    onSubmit(data)
  }

  if (!isOpen) return null

  const isAdmin = user?.role === 'admin'

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            {task ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title *
            </label>
            <input
              type="text"
              {...register('title', { required: 'Title is required' })}
              className="input-field"
              placeholder="Enter task title"
            />
            {errors.title && (
              <p className="text-red-600 text-sm mt-1">{errors.title.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description *
            </label>
            <textarea
              {...register('description', { required: 'Description is required' })}
              rows={4}
              className="input-field"
              placeholder="Enter task description"
            />
            {errors.description && (
              <p className="text-red-600 text-sm mt-1">{errors.description.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Due Date *
            </label>
            <input
              type="date"
              {...register('dueDate', { required: 'Due date is required' })}
              className="input-field"
            />
            {errors.dueDate && (
              <p className="text-red-600 text-sm mt-1">{errors.dueDate.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Priority
            </label>
            <select
              {...register('priority')}
              className="input-field"
            >
              {PRIORITY_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Assign To *
            </label>
            <select
              {...register('assignedTo', { required: 'Please assign the task to someone' })}
              className="input-field"
              disabled={loadingUsers}
            >
              <option value="">Select a user</option>
              {users.map(userOption => (
                <option key={userOption._id} value={userOption._id}>
                  {userOption.fullName} ({userOption.email})
                  {userOption._id === user?._id ? ' (You)' : ''}
                </option>
              ))}
            </select>
            {errors.assignedTo && (
              <p className="text-red-600 text-sm mt-1">{errors.assignedTo.message}</p>
            )}
            
            {/* Role-based assignment info */}
            {!isAdmin && (
              <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-md">
                <div className="flex items-start">
                  <Info className="h-4 w-4 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <p className="text-sm text-blue-700">
                    You can only assign tasks to yourself. Only admins can assign tasks to other users.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex-1"
              disabled={loading}
            >
              {loading ? 'Saving...' : task ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TaskForm