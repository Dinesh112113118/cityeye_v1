import React, { useEffect, useMemo, useState } from 'react'
import { useAppStore } from '../store'

function makeId() { return 'i' + Math.random().toString(36).slice(2, 9) }

export default function LiveIncidents() {
  const incidents = useAppStore((s) => s.incidents)
  const addIncident = useAppStore((s) => s.addIncident)
  const removeIncident = useAppStore((s) => s.removeIncident)
  const setRisk = useAppStore((s) => s.setRisk)

  const [filter, setFilter] = useState('ALL')
  const filtered = useMemo(() => incidents.filter((i) => filter === 'ALL' ? true : i.level === filter), [incidents, filter])

  useEffect(() => {
    // Simulate live incidents arriving every 18-28 seconds
    const interval = setInterval(() => {
      const types = ['INFO', 'WARNING', 'CRITICAL']
      const pick = types[Math.floor(Math.random() * types.length)]
      const item = {
        id: makeId(),
        level: pick,
        title: pick === 'CRITICAL' ? 'Crowd Surge Predicted' : pick === 'WARNING' ? 'Traffic Slowdown' : 'Sensor Update',
        desc: pick === 'CRITICAL' ? 'New high-risk event detected.' : pick === 'WARNING' ? 'Localized congestion.' : 'Routine sensor reading.',
        time: 'Now',
        confidence: pick === 'CRITICAL' ? 90 : undefined,
        sector: pick === 'CRITICAL' ? 'SECTOR ' + (2 + Math.floor(Math.random() * 8)) : undefined,
      }
      addIncident(item)
      // If critical, update global risk
      if (item.level === 'CRITICAL') setRisk('CRITICAL', item.sector)
    }, 18000 + Math.random() * 10000)
    return () => clearInterval(interval)
  }, [addIncident, setRisk])

  function onClickIncident(item) {
    if (item.level === 'CRITICAL') setRisk('CRITICAL', item.sector)
  }

  function dismiss(id) {
    removeIncident(id)
  }

  return (
    <div className="p-2 overflow-y-auto flex-1 max-h-[500px]">
      <div className="flex items-center justify-between mb-2">
        <div className="flex gap-2">
          {['ALL', 'CRITICAL', 'WARNING', 'INFO'].map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`px-2 py-1 text-xs rounded ${filter === f ? 'bg-slate-900 text-white' : 'bg-slate-100 dark:bg-[#182634] text-slate-700 dark:text-white'}`}>{f}</button>
          ))}
        </div>
        <button onClick={() => useAppStore.getState().clearIncidents()} className="text-xs text-slate-500 hover:text-slate-900">Clear</button>
      </div>

      {filtered.length === 0 && <div className="text-xs text-slate-500 p-3">No incidents</div>}

      {filtered.map((item) => (
        <div key={item.id} className={`p-3 mb-2 rounded-lg ${item.level === 'CRITICAL' ? 'bg-danger/5 border border-danger/10 hover:bg-danger/10' : 'bg-white dark:bg-[#182634] border border-slate-200 dark:border-[#223649]'} transition-colors cursor-pointer group`}>
          <div className="flex justify-between items-start mb-1">
            <div className="flex items-center gap-3">
              <span className={`text-xs font-bold ${item.level === 'CRITICAL' ? 'text-danger' : item.level === 'WARNING' ? 'text-warning' : 'text-primary'} flex items-center gap-1`}>{item.level}</span>
              <span className="text-[10px] text-slate-400">{item.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => dismiss(item.id)} className="text-[11px] text-slate-500 hover:text-slate-900">Dismiss</button>
            </div>
          </div>
          <h4 onClick={() => onClickIncident(item)} className="text-sm font-bold text-slate-900 dark:text-white mb-1 group-hover:text-danger transition-colors cursor-pointer">{item.title}</h4>
          <p className="text-xs text-slate-500 dark:text-[#90adcb] mb-2">{item.desc}</p>
          {item.confidence && <div className="flex gap-2"><span className="text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-black/20 border border-slate-200 dark:border-white/10 text-slate-500">AI Confidence: {item.confidence}%</span></div>}
        </div>
      ))}
    </div>
  )
}
