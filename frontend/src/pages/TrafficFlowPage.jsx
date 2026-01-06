import React, { useState } from 'react'
import SurveillanceGrid from '../components/SurveillanceGrid'
import ConfirmDialog from '../components/ConfirmDialog'

export default function TrafficFlowPage() {
  const [confirmAction, setConfirmAction] = useState(null)

  const handleManageRoute = (routeName) => {
    alert(`🚦 Managing ${routeName}\n\nTraffic control activated\nRerouting options available`)
  }

  const handleTrafficControl = (action, route) => {
    setConfirmAction({ action, route })
  }

  const executeTrafficControl = () => {
    const { action, route } = confirmAction
    alert(`✅ ${action} applied to ${route || 'all routes'}\n\nTraffic signals updated\nVehicles being redirected`)
  }

  const trafficRoutes = [
    { id: 1, name: 'Route A - Main Avenue', status: 'Free Flow', speed: '45 km/h', vehicles: 234 },
    { id: 2, name: 'Route B - Central Plaza', status: 'Moderate', speed: '28 km/h', vehicles: 567 },
    { id: 3, name: 'Route C - Sector 4', status: 'Congested', speed: '12 km/h', vehicles: 892 },
    { id: 4, name: 'Route D - Emergency Access', status: 'Clear', speed: '55 km/h', vehicles: 45 },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Traffic Flow Management</h1>
        <p className="text-sm text-slate-500 dark:text-[#90adcb] mt-1">Real-time traffic monitoring with ethical privacy controls</p>
      </div>

      {/* Traffic Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
          <p className="text-sm font-medium text-slate-500 dark:text-[#90adcb] mb-2">Avg Speed</p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">35 km/h</p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
          <p className="text-sm font-medium text-slate-500 dark:text-[#90adcb] mb-2">Congested Routes</p>
          <p className="text-3xl font-bold text-danger">2</p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
          <p className="text-sm font-medium text-slate-500 dark:text-[#90adcb] mb-2">Total Vehicles</p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">1,738</p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
          <p className="text-sm font-medium text-slate-500 dark:text-[#90adcb] mb-2">Privacy Mode</p>
          <p className="text-3xl font-bold text-success">Active</p>
        </div>
      </div>

      {/* Live Cameras */}
      <SurveillanceGrid />

      {/* Route Status */}
      <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
        <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">Route Status</h3>
        <div className="space-y-3">
          {trafficRoutes.map((route) => (
            <div key={route.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-[#182634] rounded-lg">
              <div className="flex items-center gap-4">
                <div className={`size-3 rounded-full ${
                  route.status === 'Congested' ? 'bg-danger animate-pulse' :
                  route.status === 'Moderate' ? 'bg-warning' : 'bg-success'
                }`} />
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{route.name}</p>
                  <p className="text-xs text-slate-500 dark:text-[#90adcb]">{route.status}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-xl font-bold text-slate-900 dark:text-white">{route.speed}</p>
                  <p className="text-xs text-slate-500 dark:text-[#90adcb]">Speed</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-slate-900 dark:text-white">{route.vehicles}</p>
                  <p className="text-xs text-slate-500 dark:text-[#90adcb]">Vehicles</p>
                </div>
                <button 
                  onClick={() => handleManageRoute(route.name)}
                  className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
                >
                  Manage
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Traffic Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">Traffic Light Control</h3>
          <div className="space-y-3">
            <button 
              onClick={() => handleTrafficControl('Override to Green', 'Route A')}
              className="w-full px-4 py-3 bg-success text-white rounded-lg font-medium hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">traffic</span>
              Override to Green - Route A
            </button>
            <button 
              onClick={() => handleTrafficControl('Caution Mode', 'Route C')}
              className="w-full px-4 py-3 bg-warning text-white rounded-lg font-medium hover:bg-yellow-600 transition-colors flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">warning</span>
              Caution Mode - Route C
            </button>
            <button 
              onClick={() => handleTrafficControl('Emergency Stop', 'All Routes')}
              className="w-full px-4 py-3 bg-danger text-white rounded-lg font-medium hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">block</span>
              Emergency Stop - All Routes
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">Privacy Controls</h3>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-slate-600 dark:text-[#90adcb]">Auto-blur Faces</span>
              <input type="checkbox" defaultChecked className="toggle" />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-slate-600 dark:text-[#90adcb]">Hide License Plates</span>
              <input type="checkbox" defaultChecked className="toggle" />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-slate-600 dark:text-[#90adcb]">Anonymize Tracking</span>
              <input type="checkbox" defaultChecked className="toggle" />
            </label>
            <div className="pt-3 border-t border-slate-200 dark:border-[#223649]">
              <p className="text-xs text-slate-500 dark:text-[#90adcb] flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-success">shield</span>
                All privacy protocols active and compliant
              </p>
            </div>
          </div>
        </div>
                      </div>
                
                      <ConfirmDialog
                        isOpen={!!confirmAction}
                        onClose={() => setConfirmAction(null)}
                        onConfirm={executeTrafficControl}
                        title="Confirm Traffic Control"
                        message={confirmAction ? `Apply ${confirmAction.action} to ${confirmAction.route}? This will affect traffic flow immediately.` : ''}
                        confirmText="Apply"
                        confirmColor="warning"
                      />
                    </div>
  )
}