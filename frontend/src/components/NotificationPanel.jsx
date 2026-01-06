import React, { useState } from 'react'

export default function NotificationPanel({ onClose }) {
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'critical', title: 'Critical Alert', message: 'Crowd surge detected at Gate 3', time: '2 min ago', read: false },
    { id: 2, type: 'warning', title: 'Traffic Update', message: 'Route C experiencing delays', time: '15 min ago', read: false },
    { id: 3, type: 'info', title: 'System Update', message: 'AI models retrained successfully', time: '1 hour ago', read: true },
    { id: 4, type: 'success', title: 'Incident Resolved', message: 'Gate 3 situation normalized', time: '2 hours ago', read: true },
    { id: 5, type: 'info', title: 'Shift Change', message: 'Units 7 & 8 now on duty', time: '3 hours ago', read: true },
  ])

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  const handleViewAll = () => {
    alert('📋 Opening full notifications history\n\nShowing all notifications from the past 30 days')
    onClose()
  }


  return (
    <div className="absolute top-full right-0 mt-2 w-96 max-h-[600px] overflow-hidden rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] shadow-2xl z-50">
      {/* Header */}
      <div className="sticky top-0 bg-white dark:bg-[#101a23] border-b border-slate-200 dark:border-[#223649] p-4 flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white">Notifications</h3>
          <p className="text-xs text-slate-500 dark:text-[#90adcb]">
            {notifications.filter(n => !n.read).length} unread
          </p>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      {/* Notifications List */}
      <div className="overflow-y-auto max-h-[500px]">
        {notifications.map((notif) => (
          <div
            key={notif.id}
            className={`p-4 border-b border-slate-100 dark:border-[#223649] hover:bg-slate-50 dark:hover:bg-[#182634] transition-colors cursor-pointer ${
              !notif.read ? 'bg-primary/5' : ''
            }`}
          >
            <div className="flex gap-3">
              <div className={`flex-shrink-0 size-10 rounded-full flex items-center justify-center ${
                notif.type === 'critical' ? 'bg-danger/20 text-danger' :
                notif.type === 'warning' ? 'bg-warning/20 text-warning' :
                notif.type === 'success' ? 'bg-success/20 text-success' :
                'bg-primary/20 text-primary'
              }`}>
                <span className="material-symbols-outlined text-xl">
                  {notif.type === 'critical' ? 'warning' :
                   notif.type === 'warning' ? 'error' :
                   notif.type === 'success' ? 'check_circle' : 'info'}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">{notif.title}</h4>
                  {!notif.read && <span className="size-2 rounded-full bg-primary flex-shrink-0 mt-1" />}
                </div>
                <p className="text-sm text-slate-600 dark:text-[#90adcb] mb-1">{notif.message}</p>
                <p className="text-xs text-slate-400 dark:text-slate-500">{notif.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="sticky bottom-0 bg-slate-50 dark:bg-[#182634] border-t border-slate-200 dark:border-[#223649] p-3 flex gap-2">
        <button 
          onClick={handleMarkAllRead}
          className="flex-1 px-3 py-2 bg-white dark:bg-[#101a23] text-slate-600 dark:text-white rounded-lg text-sm font-medium hover:bg-slate-100 dark:hover:bg-[#223649] transition-colors border border-slate-200 dark:border-[#223649]"
        >
          Mark All Read
        </button>
        <button 
          onClick={handleViewAll}
          className="flex-1 px-3 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
        >
          View All
        </button>
      </div>
    </div>
  )
}