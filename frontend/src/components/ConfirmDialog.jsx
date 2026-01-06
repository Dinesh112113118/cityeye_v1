import React from 'react'

export default function ConfirmDialog({ isOpen, onClose, onConfirm, title, message, confirmText = 'Confirm', confirmColor = 'primary' }) {
  if (!isOpen) return null

  const colorClasses = {
    primary: 'bg-primary hover:bg-blue-600',
    danger: 'bg-danger hover:bg-red-600',
    success: 'bg-success hover:bg-green-600',
    warning: 'bg-warning hover:bg-yellow-600'
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-[#101a23] rounded-xl border border-slate-200 dark:border-[#223649] shadow-2xl w-full max-w-md">
        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{title}</h3>
          <p className="text-sm text-slate-600 dark:text-[#90adcb] mb-6">{message}</p>
          <div className="flex gap-3 justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 dark:bg-[#223649] text-slate-600 dark:text-white rounded-lg font-medium hover:bg-slate-200 dark:hover:bg-[#324a61] transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onConfirm()
                onClose()
              }}
              className={`px-4 py-2 text-white rounded-lg font-medium transition-colors ${colorClasses[confirmColor]}`}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}