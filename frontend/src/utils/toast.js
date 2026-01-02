import toast from 'react-hot-toast'

export const showSuccess = (message) => {
  toast.success(message, {
    duration: 3000,
    position: 'top-right',
    style: {
      background: '#10B981',
      color: '#ffffff',
    },
    iconTheme: {
      primary: '#ffffff',
      secondary: '#10B981',
    },
  })
}

export const showError = (message) => {
  toast.error(message, {
    duration: 4000,
    position: 'top-right',
    style: {
      background: '#EF4444',
      color: '#ffffff',
    },
    iconTheme: {
      primary: '#ffffff',
      secondary: '#EF4444',
    },
  })
}

export const showWarning = (message) => {
  toast((t) => (
    <div className="flex items-center">
      <div className="flex-shrink-0">
        <svg className="h-5 w-5 text-yellow-600" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
      </div>
      <div className="ml-3">
        <p className="text-sm text-gray-900">{message}</p>
      </div>
    </div>
  ), {
    duration: 3500,
    position: 'top-right',
    style: {
      background: '#FEF3C7',
      border: '1px solid #F59E0B',
    },
  })
}

export const showLoading = (message) => {
  return toast.loading(message, {
    position: 'top-right',
  })
}

export const dismissToast = (toastId) => {
  toast.dismiss(toastId)
}