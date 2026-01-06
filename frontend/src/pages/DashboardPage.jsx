import React, { useState } from 'react'
import TrendChart from '../components/TrendChart'
import DirectiveFeed from '../components/DirectiveFeed'
import SurveillanceGrid from '../components/SurveillanceGrid'
import ZoneMap from '../components/ZoneMap'
import LiveIncidents from '../components/LiveIncidents'
import ConfirmDialog from '../components/ConfirmDialog'

export default function DashboardPage() {
  const [showNotifyDialog, setShowNotifyDialog] = useState(false)

  const handleNotifyAuthorities = () => {
    alert('✅ Emergency alert sent to authorities!\n\nUnits dispatched to Gate 3\nEstimated arrival: 3 minutes')
  }

  return (
    <div className="space-y-6">
      {/* Critical Alert Section */}
      <section className="w-full">
        <div className="relative overflow-hidden rounded-xl border border-danger/50 dark:border-danger/30 bg-danger/5 dark:bg-danger/10 animate-alert-pulse shadow-lg shadow-danger/10 p-5 md:p-6">
          <div className="absolute -left-10 -top-10 size-64 rounded-full bg-danger/20 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start md:items-center gap-5">
              <div className="relative flex-shrink-0">
                <div className="absolute inset-0 rounded-full bg-danger animate-ping-slow opacity-75" />
                <div className="relative flex size-14 items-center justify-center rounded-full bg-danger text-white shadow-lg shadow-danger/40">
                  <span className="material-symbols-outlined text-3xl">warning</span>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1.5 rounded bg-slate-900/5 dark:bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 border border-slate-900/10 dark:border-white/10 shadow-sm">
                    <span className="material-symbols-outlined text-[14px]">ads_click</span>
                    Selected: Sector 7
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-slate-900 dark:text-white">Risk Rising</h2>
                  <span className="inline-flex items-center rounded-full bg-danger/20 px-2.5 py-0.5 text-xs font-bold text-danger uppercase border border-danger/30">
                    Critical Level
                  </span>
                </div>
                <p className="text-base md:text-lg text-slate-700 dark:text-slate-200 font-medium">High probability of collision detected in currently monitored zone.</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-2 md:mt-0">
              <button 
                onClick={() => setShowNotifyDialog(true)}
                className="group flex flex-col items-center justify-center gap-0.5 rounded-lg bg-danger px-6 py-2 text-white shadow-lg shadow-danger/20 hover:bg-red-600 transition-all"
              >
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px]">notification_important</span>
                  <span className="text-sm font-bold tracking-wide">NOTIFY AUTHORITIES</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="flex flex-col gap-2 rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5 shadow-sm hud-panel">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500 dark:text-[#90adcb]">Total Crowd Count</p>
            <span className="material-symbols-outlined text-primary">groups</span>
          </div>
          <div className="flex items-end gap-2">
            <p className="text-3xl font-bold text-slate-900 dark:text-white">12,482</p>
            <span className="mb-1 flex items-center text-xs font-bold text-success"><span className="material-symbols-outlined text-sm">trending_up</span> +12%</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5 shadow-sm hud-panel">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500 dark:text-[#90adcb]">Traffic Density</p>
            <span className="material-symbols-outlined text-warning">traffic</span>
          </div>
          <div className="flex items-end gap-2">
            <p className="text-3xl font-bold text-slate-900 dark:text-white">High</p>
            <span className="mb-1 text-xs font-bold text-slate-400">Sector 4, 7</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5 shadow-sm hud-panel">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500 dark:text-[#90adcb]">Privacy Mode</p>
            <span className="material-symbols-outlined text-success">visibility_off</span>
          </div>
          <div className="flex items-end gap-2">
            <p className="text-3xl font-bold text-slate-900 dark:text-white">Active</p>
            <span className="mb-1 text-xs font-bold text-slate-400">Faces Blurred</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5 shadow-sm hud-panel">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500 dark:text-[#90adcb]">Active Units</p>
            <span className="material-symbols-outlined text-primary">local_police</span>
          </div>
          <div className="flex items-end gap-2">
            <p className="text-3xl font-bold text-slate-900 dark:text-white">24</p>
            <span className="mb-1 flex items-center text-xs font-bold text-warning"><span className="material-symbols-outlined text-sm">schedule</span> Assigning...</span>
          </div>
        </div>
      </div>

      {/* Main Features Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TrendChart />
        <DirectiveFeed />
      </div>

      <SurveillanceGrid />
      <ZoneMap />

      {/* Live Incidents */}
      <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] shadow-sm">
        <div className="p-4 border-b border-slate-200 dark:border-[#223649] flex justify-between items-center">
          <h3 className="font-bold text-slate-900 dark:text-white">Live Incidents</h3>
          <span className="text-xs bg-slate-100 dark:bg-[#223649] text-slate-500 dark:text-[#90adcb] px-2 py-1 rounded">Real-time</span>
        </div>
        <LiveIncidents />
      </div>

      <ConfirmDialog
        isOpen={showNotifyDialog}
        onClose={() => setShowNotifyDialog(false)}
        onConfirm={handleNotifyAuthorities}
        title="Notify Authorities"
        message="This will send an emergency alert to all available units and dispatch them to the critical zone. Continue?"
        confirmText="Send Alert"
        confirmColor="danger"
      />
    </div>
  )
}