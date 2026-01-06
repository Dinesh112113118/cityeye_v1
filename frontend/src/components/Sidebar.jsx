import React from 'react'

export default function Sidebar({ currentPage, onNavigate }) {
  const menuItems = [
    { id: 'dashboard', icon: 'dashboard', label: 'Dashboard' },
    { id: 'livemap', icon: 'map', label: 'Live Map' },
    { id: 'crowd', icon: 'groups', label: 'Crowd Density' },
    { id: 'traffic', icon: 'traffic', label: 'Traffic Flow' },
    { id: 'history', icon: 'history', label: 'Incident History' },
    { id: 'ai', icon: 'psychology', label: 'AI Predictions' },
  ]

  return (
    <aside className="hidden w-64 flex-col gap-6 overflow-y-auto border-r border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-4 lg:flex">
      <div className="flex flex-col gap-1">
        <p className="px-2 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-[#58738b]">Monitoring</p>
        <nav className="flex flex-col gap-1 mt-2">
          {menuItems.slice(0, 4).map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 font-medium transition-colors text-left ${
                currentPage === item.id
                  ? 'bg-primary/10 text-primary'
                  : 'text-slate-600 dark:text-[#90adcb] hover:bg-slate-100 dark:hover:bg-[#223649]'
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex flex-col gap-1">
        <p className="px-2 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-[#58738b]">Analytics</p>
        <nav className="flex flex-col gap-1 mt-2">
          {menuItems.slice(4).map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 font-medium transition-colors text-left ${
                currentPage === item.id
                  ? 'bg-primary/10 text-primary'
                  : 'text-slate-600 dark:text-[#90adcb] hover:bg-slate-100 dark:hover:bg-[#223649]'
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto rounded-xl bg-slate-100 dark:bg-[#1c2a38] p-4">
        <div className="flex items-center gap-2 mb-2 text-warning">
          <span className="material-symbols-outlined text-sm">bolt</span>
          <span className="text-xs font-bold uppercase">System Status</span>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-slate-600 dark:text-[#90adcb]">
            <span>CPU Load</span>
            <span>42%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-[#101a23]">
            <div className="h-full w-[42%] rounded-full bg-primary" />
          </div>
          <div className="flex justify-between text-xs text-slate-600 dark:text-[#90adcb]">
            <span>Network</span>
            <span>1.2 GB/s</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-[#101a23]">
            <div className="h-full w-[78%] rounded-full bg-success" />
          </div>
        </div>
      </div>
    </aside>
  )
}
