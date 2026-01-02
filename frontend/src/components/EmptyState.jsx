import { CheckSquare } from 'lucide-react'

const EmptyState = ({ 
  icon: Icon = CheckSquare,
  title = "No items found",
  description = "There are no items to display.",
  actionLabel,
  onAction
}) => {
  return (
    <div className="text-center py-12">
      <Icon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
      <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-6">{description}</p>
      {actionLabel && onAction && (
        <button onClick={onAction} className="btn-primary">
          {actionLabel}
        </button>
      )}
    </div>
  )
}

export default EmptyState