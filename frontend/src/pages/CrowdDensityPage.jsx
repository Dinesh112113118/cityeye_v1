import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const densityData = [
  { zone: 'Gate 3', density: 94, status: 'critical' },
  { zone: 'Central Plaza', density: 76, status: 'warning' },
  { zone: 'Sector 4', density: 68, status: 'warning' },
  { zone: 'Sector 7', density: 52, status: 'normal' },
  { zone: 'Gate 1', density: 42, status: 'normal' },
  { zone: 'Exit B', density: 28, status: 'normal' },
]

const COLORS = {
  critical: '#EF4444',
  warning: '#F59E0B',
  normal: '#10B981'
}

export default function CrowdDensityPage() {
  const handleMonitor = (zoneName) => {
    alert(`👁️ Now monitoring ${zoneName}\n\nLive feed activated\nAI analysis enabled`)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Crowd Density Analysis</h1>
        <p className="text-sm text-slate-500 dark:text-[#90adcb] mt-1">Real-time crowd monitoring and analytics</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
          <p className="text-sm font-medium text-slate-500 dark:text-[#90adcb] mb-2">Average Density</p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">60%</p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
          <p className="text-sm font-medium text-slate-500 dark:text-[#90adcb] mb-2">Peak Zones</p>
          <p className="text-3xl font-bold text-danger">3</p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
          <p className="text-sm font-medium text-slate-500 dark:text-[#90adcb] mb-2">Total People</p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">12,482</p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
          <p className="text-sm font-medium text-slate-500 dark:text-[#90adcb] mb-2">Capacity</p>
          <p className="text-3xl font-bold text-warning">78%</p>
        </div>
      </div>

      {/* Density Chart */}
      <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
        <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">Zone Density Levels</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={densityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.1} />
              <XAxis dataKey="zone" stroke="#94A3B8" fontSize={12} />
              <YAxis stroke="#94A3B8" fontSize={12} label={{ value: 'Density %', angle: -90, position: 'insideLeft' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Bar dataKey="density" radius={[8, 8, 0, 0]}>
                {densityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[entry.status]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Zone Details */}
      <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
        <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">Zone Details</h3>
        <div className="space-y-3">
          {densityData.map((zone) => (
            <div key={zone.zone} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-[#182634] rounded-lg">
              <div className="flex items-center gap-4">
                <div className={`size-3 rounded-full ${
                  zone.status === 'critical' ? 'bg-danger' :
                  zone.status === 'warning' ? 'bg-warning' : 'bg-success'
                } ${zone.status === 'critical' ? 'animate-pulse' : ''}`} />
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{zone.zone}</p>
                  <p className="text-xs text-slate-500 dark:text-[#90adcb] capitalize">{zone.status} Status</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{zone.density}%</p>
                  <p className="text-xs text-slate-500 dark:text-[#90adcb]">Density</p>
                </div>
                <button 
                  onClick={() => handleMonitor(zone.zone)}
                  className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
                >
                  Monitor
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}