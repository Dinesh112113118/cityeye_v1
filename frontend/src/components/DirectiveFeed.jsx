import React, { useEffect, useState } from 'react'
import { generateAlerts } from '../mockData'

export default function DirectiveFeed() {
  const [alerts, setAlerts] = useState([])
  const [acknowledgedIds, setAcknowledgedIds] = useState(new Set())

  useEffect(() => {
    // Load initial alerts
    setAlerts(generateAlerts())

    // Simulate new critical alerts arriving every 10 seconds
    const interval = setInterval(() => {
      const newAlert = {
        id: 'alert-' + Date.now(),
        type: Math.random() > 0.5 ? 'CRITICAL' : 'WARNING',
        title: Math.random() > 0.5 ? 'CRITICAL RISK: GATE 3' : 'CROWD DENSITY RISING',
        directive: Math.random() > 0.5 
          ? 'Action Required: Open Emergency Exit B.' 
          : 'Deploy Units 7 & 8 to Sector 4 for crowd control.',
        sector: 'Sector ' + Math.floor(Math.random() * 8 + 1),
        confidence: Math.floor(Math.random() * 15 + 80),
        timestamp: Date.now()
      }
      
      setAlerts(prev => [newAlert, ...prev].slice(0, 10))
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  const handleAcknowledge = (alertId) => {
    setAcknowledgedIds(prev => new Set([...prev, alertId]))
  }

  const formatTime = (timestamp) => {
    const diff = Date.now() - timestamp
    if (diff < 60000) return 'Just now'
    if (diff < 3600000) return Math.floor(diff / 60000) + 'm ago'
    return Math.floor(diff / 3600000) + 'h ago'
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white/85 dark:bg-[#101a23]/75 backdrop-blur-md shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">Directive Feed</h3>
          <p className="text-xs text-slate-500 dark:text-[#90adcb] uppercase tracking-wider font-medium">Action-Oriented Alerts</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-danger/10 px-3 py-1 text-xs font-bold text-danger">
          <span className="material-symbols-outlined text-sm">warning</span>
          {alerts.filter(a => a.type === 'CRITICAL' && !acknowledgedIds.has(a.id || a.title)).length} Critical
        </span>
      </div>

      <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
        {alerts.map((alert, index) => {
          const alertId = alert.id || alert.title
          const isAcknowledged = acknowledgedIds.has(alertId)
          const isCritical = alert.type === 'CRITICAL'

          return (
            <div
              key={alertId + index}
              className={`rounded-lg p-4 border transition-all ${
                isCritical && !isAcknowledged
                  ? 'bg-danger/10 dark:bg-danger/5 border-danger/50 shadow-lg shadow-danger/10'
                  : alert.type === 'WARNING'
                  ? 'bg-warning/5 dark:bg-warning/5 border-warning/30'
                  : 'bg-slate-50 dark:bg-[#182634] border-slate-200 dark:border-[#223649]'
              } ${isAcknowledged ? 'opacity-50' : ''}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`flex items-center justify-center size-10 rounded-full ${
                    isCritical 
                      ? 'bg-danger/20 text-danger' 
                      : alert.type === 'WARNING'
                      ? 'bg-warning/20 text-warning'
                      : 'bg-primary/20 text-primary'
                  }`}>
                    <span className="material-symbols-outlined text-xl">
                      {isCritical ? 'notification_important' : alert.type === 'WARNING' ? 'warning' : 'info'}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`inline-flex items-center text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        isCritical 
                          ? 'bg-danger/20 text-danger' 
                          : alert.type === 'WARNING'
                          ? 'bg-warning/20 text-warning'
                          : 'bg-primary/20 text-primary'
                      }`}>
                        {alert.type}
                      </span>
                      <span className="text-[10px] text-slate-400 dark:text-[#90adcb]">{formatTime(alert.timestamp)}</span>
                    </div>
                    <h4 className={`font-bold text-lg leading-tight ${
                      isCritical 
                        ? 'text-danger dark:text-danger' 
                        : 'text-slate-900 dark:text-white'
                    }`}>
                      {alert.title}
                    </h4>
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <p className="text-sm text-slate-700 dark:text-slate-200 font-medium mb-2">
                  {alert.directive}
                </p>
                <div className="flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1 text-slate-500 dark:text-[#90adcb]">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    {alert.sector}
                  </span>
                  {alert.confidence && (
                    <span className="flex items-center gap-1 text-slate-500 dark:text-[#90adcb]">
                      <span className="material-symbols-outlined text-sm">psychology</span>
                      AI Confidence: {alert.confidence}%
                    </span>
                  )}
                </div>
              </div>

              {isCritical && !isAcknowledged && (
                <button
                  onClick={() => handleAcknowledge(alertId)}
                  className="w-full flex items-center justify-center gap-2 rounded-lg bg-danger hover:bg-red-600 px-4 py-3 text-white font-bold text-sm shadow-lg shadow-danger/20 transition-all focus:outline-none focus:ring-2 focus:ring-danger focus:ring-offset-2 dark:focus:ring-offset-[#101a23]"
                >
                  <span className="material-symbols-outlined text-lg">check_circle</span>
                  ACKNOWLEDGE
                </button>
              )}

              {isAcknowledged && (
                <div className="flex items-center gap-2 text-xs text-success">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  <span className="font-medium">Acknowledged</span>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}