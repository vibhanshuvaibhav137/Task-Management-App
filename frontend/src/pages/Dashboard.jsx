import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useTask } from '../context/TaskContext'
import { Link } from 'react-router-dom'
import { 
  CheckSquare, 
  Clock, 
  AlertTriangle, 
  TrendingUp,
  Plus,
  Users,
  Calendar
} from 'lucide-react'

const Dashboard = () => {
  const { user } = useAuth()
  const { stats, fetchTaskStats, fetchMyTasks } = useTask()
  const [recentTasks, setRecentTasks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    setLoading(true)
    await fetchTaskStats()
    const tasks = await fetchMyTasks({ limit: 5, sortBy: 'createdAt', sortOrder: 'desc' })
    if (tasks) {
      setRecentTasks(tasks.docs || [])
    }
    setLoading(false)
  }

  const StatCard = ({ title, value, icon: Icon, color, description }) => (
    <div className="bg-white rounded-lg shadow-md p-6 border-l-4" style={{ borderLeftColor: color }}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {description && <p className="text-xs text-gray-500 mt-1">{description}</p>}
        </div>
        <Icon className="h-8 w-8" style={{ color }} />
      </div>
    </div>
  )

  const QuickActionCard = ({ title, description, icon: Icon, link, color }) => (
    <Link to={link} className="block">
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200 border-l-4" style={{ borderLeftColor: color }}>
        <div className="flex items-center space-x-4">
          <Icon className="h-8 w-8" style={{ color }} />
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <p className="text-gray-600">{description}</p>
          </div>
        </div>
      </div>
    </Link>
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-64 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.fullName}!
          </h1>
          <p className="text-gray-600 mt-2">
            Here's an overview of your tasks and recent activity.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Tasks"
            value={stats.total || 0}
            icon={CheckSquare}
            color="#3B82F6"
            description="All your tasks"
          />
          <StatCard
            title="Pending"
            value={stats.pending || 0}
            icon={Clock}
            color="#F59E0B"
            description="Tasks waiting to start"
          />
          <StatCard
            title="In Progress"
            value={stats.inProgress || 0}
            icon={TrendingUp}
            color="#8B5CF6"
            description="Currently working on"
          />
          <StatCard
            title="Completed"
            value={stats.completed || 0}
            icon={CheckSquare}
            color="#10B981"
            description="Successfully finished"
          />
        </div>

        {/* Priority Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            title="High Priority"
            value={stats.highPriority || 0}
            icon={AlertTriangle}
            color="#EF4444"
            description="Urgent tasks"
          />
          <StatCard
            title="Medium Priority"
            value={stats.mediumPriority || 0}
            icon={Clock}
            color="#F59E0B"
            description="Important tasks"
          />
          <StatCard
            title="Low Priority"
            value={stats.lowPriority || 0}
            icon={TrendingUp}
            color="#10B981"
            description="Can wait tasks"
          />
        </div>

        {/* Overdue Warning */}
        {stats.overdue > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
            <div className="flex items-center">
              <AlertTriangle className="h-6 w-6 text-red-500 mr-3" />
              <div>
                <h3 className="text-lg font-semibold text-red-800">
                  {stats.overdue} Overdue Task{stats.overdue !== 1 ? 's' : ''}
                </h3>
                <p className="text-red-600">
                  You have tasks that are past their due date. Please review and update them.
                </p>
              </div>
              <Link to="/tasks?status=pending" className="ml-auto btn-danger">
                View Overdue
              </Link>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <QuickActionCard
              title="Create New Task"
              description="Add a new task to your list"
              icon={Plus}
              link="/tasks"
              color="#3B82F6"
            />
            <QuickActionCard
              title="View All Tasks"
              description="See all your tasks in one place"
              icon={CheckSquare}
              link="/tasks"
              color="#10B981"
            />
            <QuickActionCard
              title="My Tasks"
              description="Focus on tasks assigned to you"
              icon={Users}
              link="/tasks?filter=my-tasks"
              color="#8B5CF6"
            />
          </div>
        </div>

        {/* Recent Tasks */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Tasks</h2>
            <Link to="/tasks" className="text-primary-600 hover:text-primary-700 font-medium">
              View all tasks →
            </Link>
          </div>

          {recentTasks.length > 0 ? (
            <div className="space-y-4">
              {recentTasks.map(task => (
                <div key={task._id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{task.title}</h3>
                    <p className="text-gray-600 text-sm">{task.description.slice(0, 100)}...</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        task.priority === 'high' ? 'bg-red-100 text-red-800' :
                        task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {task.priority} priority
                      </span>
                      <span className="text-xs text-gray-500 flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        Due {new Date(task.dueDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                      task.status === 'completed' ? 'bg-green-100 text-green-800' :
                      task.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {task.status.replace('-', ' ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <CheckSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks yet</h3>
              <p className="text-gray-600 mb-4">Get started by creating your first task.</p>
              <Link to="/tasks" className="btn-primary">
                Create Task
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard