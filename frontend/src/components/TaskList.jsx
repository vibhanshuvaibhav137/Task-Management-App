import { useState, useEffect } from 'react'
import TaskCard from './TaskCard'
import TaskForm from './TaskForm'
import { useTask } from '../context/TaskContext'
import { useAuth } from '../context/AuthContext'
import { Search, Filter, Plus, ChevronLeft, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const TaskList = ({ showMyTasks = false }) => {
  const [showTaskForm, setShowTaskForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    sortBy: 'createdAt',
    sortOrder: 'desc'
  })

  const { 
    tasks, 
    loading, 
    fetchTasks, 
    fetchMyTasks, 
    createTask, 
    updateTask, 
    deleteTask, 
    updateTaskStatus 
  } = useTask()
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    loadTasks()
  }, [currentPage, filters, showMyTasks])

  const loadTasks = () => {
    const params = {
      page: currentPage,
      limit: 12,
      ...filters
    }

    if (showMyTasks) {
      fetchMyTasks(params)
    } else {
      fetchTasks(params)
    }
  }

  const handleCreateTask = async (taskData) => {
    const result = await createTask(taskData)
    if (result.success) {
      setShowTaskForm(false)
      loadTasks()
    }
  }

  const handleUpdateTask = async (taskData) => {
    const result = await updateTask(editingTask._id, taskData)
    if (result.success) {
      setEditingTask(null)
      setShowTaskForm(false)
      loadTasks()
    }
  }

  const handleDeleteTask = async (taskId) => {
    const result = await deleteTask(taskId)
    if (result.success) {
      loadTasks()
    }
  }

  const handleStatusChange = async (taskId, status) => {
    const result = await updateTaskStatus(taskId, status)
    if (result.success) {
      loadTasks()
    }
  }

  const handleEdit = (task) => {
    setEditingTask(task)
    setShowTaskForm(true)
  }

  const handleView = (taskId) => {
    navigate(`/tasks/${taskId}`)
  }

  const handleSearchChange = (e) => {
    setFilters(prev => ({ ...prev, search: e.target.value }))
    setCurrentPage(1)
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
    setCurrentPage(1)
  }

  const closeTaskForm = () => {
    setShowTaskForm(false)
    setEditingTask(null)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <h2 className="text-2xl font-bold text-gray-900">
          {showMyTasks ? 'My Tasks' : 'All Tasks'}
        </h2>
        <button
          onClick={() => setShowTaskForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>New Task</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={filters.search}
              onChange={handleSearchChange}
              className="pl-10 input-field"
            />
          </div>

          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="input-field"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <select
            value={filters.priority}
            onChange={(e) => handleFilterChange('priority', e.target.value)}
            className="input-field"
          >
            <option value="">All Priority</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>

          <select
            value={filters.sortBy}
            onChange={(e) => handleFilterChange('sortBy', e.target.value)}
            className="input-field"
          >
            <option value="createdAt">Created Date</option>
            <option value="dueDate">Due Date</option>
            <option value="priority">Priority</option>
            <option value="status">Status</option>
          </select>

          <select
            value={filters.sortOrder}
            onChange={(e) => handleFilterChange('sortOrder', e.target.value)}
            className="input-field"
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>
      </div>

      {/* Task Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="card animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2 mb-4"></div>
              <div className="h-20 bg-gray-200 rounded mb-4"></div>
              <div className="flex space-x-2">
                <div className="h-6 bg-gray-200 rounded w-20"></div>
                <div className="h-6 bg-gray-200 rounded w-16"></div>
              </div>
            </div>
          ))}
        </div>
      ) : tasks.docs && tasks.docs.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tasks.docs.map(task => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={handleEdit}
                onDelete={handleDeleteTask}
                onStatusChange={handleStatusChange}
                onView={handleView}
              />
            ))}
          </div>

          {/* Pagination */}
          {tasks.totalPages > 1 && (
            <div className="flex justify-center items-center space-x-4">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="flex items-center space-x-1 px-3 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>

              <div className="flex space-x-1">
                {[...Array(Math.min(tasks.totalPages, 5))].map((_, index) => {
                  const pageNum = index + 1
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`px-3 py-2 rounded ${
                        currentPage === pageNum
                          ? 'bg-primary-500 text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {pageNum}
                    </button>
                  )
                })}
              </div>

              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, tasks.totalPages))}
                disabled={currentPage === tasks.totalPages}
                className="flex items-center space-x-1 px-3 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          <div className="text-center text-gray-600">
            Showing {((currentPage - 1) * tasks.limit) + 1} to{' '}
            {Math.min(currentPage * tasks.limit, tasks.totalDocs)} of{' '}
            {tasks.totalDocs} tasks
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Filter className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
          <p className="text-gray-600 mb-4">
            {showMyTasks 
              ? "You don't have any tasks assigned yet." 
              : "No tasks match your current filters."}
          </p>
          <button
            onClick={() => setShowTaskForm(true)}
            className="btn-primary"
          >
            Create your first task
          </button>
        </div>
      )}

      {/* Task Form Modal */}
      <TaskForm
        isOpen={showTaskForm}
        onClose={closeTaskForm}
        onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
        task={editingTask}
        loading={loading}
      />
    </div>
  )
}

export default TaskList