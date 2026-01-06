import React from 'react'
import { useAppStore } from '../store'

export default function Alerts() {
  const { riskLevel, criticalSector } = useAppStore()
  const setRisk = useAppStore((s) => s.setRisk)

  if (riskLevel !== 'CRITICAL') return null

  const action = `DEPLOY TEAM TO ${criticalSector || 'SECTOR 4'}`

  return (
    <div className="rounded-lg p-3 bg-danger/90 text-white shadow pointer-events-auto flex items-start justify-between">
      <div className="flex items-start gap-3">
        <div className="text-xl">⚠️</div>
        <div>
          <div className="text-xs uppercase font-bold">Critical</div>
          <div className="font-bold text-lg mt-1">{action}</div>
          <div className="text-[12px] opacity-90 mt-1">AI Prediction: Crowd crush likely — immediate response required</div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={() => setRisk('NORMAL', null)} className="text-sm bg-white/20 px-3 py-1 rounded">Dismiss</button>
      </div>
    </div>
  )
}
