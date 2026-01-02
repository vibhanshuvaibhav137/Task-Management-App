import { Calendar, User, Clock, Edit, Trash2, AlertTriangle } from 'lucide-react'
import { format } from 'date-fns'
import { useState } from 'react'
import ConfirmDialog from './ConfirmDialog'
import Badge from './ui/Badge'
import { isOverdue } from '../utils/dateUtils'
import { getPriorityColor, getStatusColor } from '../utils/taskUtils'

const TaskCard = ({ task, onEdit, onDelete, onStatusChange, onView }) => {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)

  const handleDelete = () => {
    onDelete(task._id)
    setShowDeleteDialog(false)
  }

  const handleStatusChange = (e) => {
    onStatusChange(task._id, e.target.value)
  }

  const taskIsOverdue = isOverdue(task.dueDate, task.status)

  return (
    <>
      <div className={`card hover:shadow-lg transition-all duration-200 border-l-4 cursor-pointer relative ${
        taskIsOverdue ? 'border-l-red-500 bg-red-50' : 
        task.priority === 'high' ? 'border-l-red-500' :
        task.priority === 'medium' ? 'border-l-yellow-500' : 'border-l-green-500'
      }`}>
        {/* Card Header */}
        <div className="flex justify-between items-start mb-3">
          <h3 
            className="text-lg font-semibold text-gray-900 hover:text-primary-600 line-clamp-2 flex-1 pr-2"
            onClick={() => onView(task._id)}
          >
            {task.title}
          </h3>
          
          <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation()
                onEdit(task)
              }}
              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Edit Task"
            >
              <Edit className="h-4 w-4" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                setShowDeleteDialog(true)
              }}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete Task"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 mb-4 line-clamp-2 text-sm leading-relaxed">
          {task.description}
        </p>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge variant={task.priority} size="xs">
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </Badge>
          
          <Badge 
            variant={task.status === 'completed' ? 'success' : 
                    task.status === 'in-progress' ? 'info' : 'default'} 
            size="xs"
          >
            {task.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
          </Badge>
          
          {taskIsOverdue && (
            <Badge variant="error" size="xs" className="flex items-center gap-1">
              <AlertTriangle className="h-3 w-3" />
              Overdue
            </Badge>
          )}
        </div>

        {/* Task Info */}
        <div className="space-y-2 mb-4 text-sm">
          <div className="flex items-center text-gray-600">
            <Calendar className="h-4 w-4 mr-2 flex-shrink-0" />
            <span className={taskIsOverdue ? 'text-red-600 font-medium' : ''}>
              Due: {format(new Date(task.dueDate), 'MMM dd, yyyy')}
            </span>
          </div>
          
          <div className="flex items-center text-gray-600">
            <User className="h-4 w-4 mr-2 flex-shrink-0" />
            <span className="truncate">
              {task.assignedTo.fullName}
            </span>
          </div>
          
          <div className="flex items-center text-gray-500">
            <Clock className="h-4 w-4 mr-2 flex-shrink-0" />
            <span>
              Created: {format(new Date(task.createdAt), 'MMM dd')}
            </span>
          </div>
        </div>

        {/* Status Update */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <select
            value={task.status}
            onChange={handleStatusChange}
            onClick={(e) => e.stopPropagation()}
            className="text-sm border border-gray-300 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          
          <div className="text-xs text-gray-500">
            #{task._id.slice(-6)}
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDelete}
        title="Delete Task"
        message={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
        confirmText="Delete"
        danger={true}
      />
    </>
  )
}

export default TaskCard