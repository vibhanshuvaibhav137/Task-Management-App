import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { taskAPI, authAPI } from '../services/api'
import { format } from 'date-fns'
import { 
  ArrowLeft, 
  Calendar, 
  User, 
  Clock, 
  Edit, 
  Trash2,
  CheckCircle2,
  AlertCircle 
} from 'lucide-react'
import { PRIORITY_COLORS, STATUS_COLORS } from '../utils/constants'
import TaskForm from './TaskForm'
import ConfirmDialog from './ConfirmDialog'
import { useTask } from '../context/TaskContext'
import toast from 'react-hot-toast'

const TaskDetails = () => {
  const { taskId } = useParams()
  const navigate = useNavigate()
  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showEditForm, setShowEditForm] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  
  const { updateTask, deleteTask, updateTaskStatus } = useTask()

  useEffect(() => {
    fetchTaskDetails()
  }, [taskId])

  const fetchTaskDetails = async () => {
    try {
      setLoading(true)
      const response = await taskAPI.getTaskById(taskId)
      setTask(response.data.data)
    } catch (error) {
      toast.error('Failed to fetch task details')
      navigate('/tasks')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateTask = async (taskData) => {
    const result = await updateTask(task._id, taskData)
    if (result.success) {
      setTask(result.data)
      setShowEditForm(false)
    }
  }

  const handleDeleteTask = async () => {
    const result = await deleteTask(task._id)
    if (result.success) {
      navigate('/tasks')
    }
    setShowDeleteDialog(false)
  }

  const handleStatusChange = async (status) => {
    const result = await updateTaskStatus(task._id, status)
    if (result.success) {
      setTask(result.data)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  if (!task) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Task not found</h2>
          <button onClick={() => navigate('/tasks')} className="btn-primary">
            Back to Tasks
          </button>
        </div>
      </div>
    )
  }

  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'completed'

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate('/tasks')}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Tasks</span>
          </button>

          <div className="flex space-x-2">
            <button
              onClick={() => setShowEditForm(true)}
              className="btn-secondary flex items-center space-x-2"
            >
              <Edit className="h-4 w-4" />
              <span>Edit</span>
            </button>
            <button
              onClick={() => setShowDeleteDialog(true)}
              className="btn-danger flex items-center space-x-2"
            >
              <Trash2 className="h-4 w-4" />
              <span>Delete</span>
            </button>
          </div>
        </div>

        {/* Task Details Card */}
        <div className={`card mb-6 border-l-4 ${
          isOverdue ? 'border-l-red-500 bg-red-50' : 
          task.priority === 'high' ? 'border-l-red-500' :
          task.priority === 'medium' ? 'border-l-yellow-500' : 'border-l-green-500'
        }`}>
          {/* Title and Status */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6">
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{task.title}</h1>
              <div className="flex flex-wrap gap-2">
                <span className={`px-3 py-1 text-sm font-medium rounded-full border ${PRIORITY_COLORS[task.priority]}`}>
                  {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
                </span>
                <span className={`px-3 py-1 text-sm font-medium rounded-full border ${STATUS_COLORS[task.status]}`}>
                  {task.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </span>
                {isOverdue && (
                  <span className="px-3 py-1 text-sm font-medium rounded-full border bg-red-100 text-red-800 border-red-200 flex items-center space-x-1">
                    <AlertCircle className="h-3 w-3" />
                    <span>Overdue</span>
                  </span>
                )}
              </div>
            </div>

            {/* Status Update Dropdown */}
            <div className="mt-4 sm:mt-0">
              <label className="block text-sm font-medium text-gray-700 mb-2">Update Status</label>
              <select
                value={task.status}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="input-field min-w-[150px]"
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{task.description}</p>
          </div>

          {/* Task Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Due Date</p>
                  <p className={`text-sm ${isOverdue ? 'text-red-600 font-medium' : 'text-gray-600'}`}>
                    {format(new Date(task.dueDate), 'EEEE, MMMM dd, yyyy')}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <User className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Assigned To</p>
                  <p className="text-sm text-gray-600">{task.assignedTo.fullName}</p>
                  <p className="text-xs text-gray-500">{task.assignedTo.email}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Created</p>
                  <p className="text-sm text-gray-600">
                    {format(new Date(task.createdAt), 'MMMM dd, yyyy \'at\' h:mm a')}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <User className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Created By</p>
                  <p className="text-sm text-gray-600">{task.createdBy.fullName}</p>
                  <p className="text-xs text-gray-500">{task.createdBy.email}</p>
                </div>
              </div>

              {task.completedAt && (
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Completed</p>
                    <p className="text-sm text-gray-600">
                      {format(new Date(task.completedAt), 'MMMM dd, yyyy \'at\' h:mm a')}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Last Updated */}
          <div className="pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              Last updated: {format(new Date(task.updatedAt), 'MMMM dd, yyyy \'at\' h:mm a')}
            </p>
          </div>
        </div>

        {/* Task Form Modal */}
        <TaskForm
          isOpen={showEditForm}
          onClose={() => setShowEditForm(false)}
          onSubmit={handleUpdateTask}
          task={task}
        />

        {/* Delete Confirmation Dialog */}
        <ConfirmDialog
          isOpen={showDeleteDialog}
          onClose={() => setShowDeleteDialog(false)}
          onConfirm={handleDeleteTask}
          title="Delete Task"
          message={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
          confirmText="Delete"
          danger={true}
        />
      </div>
    </div>
  )
}

export default TaskDetails