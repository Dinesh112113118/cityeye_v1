import React, { useState } from 'react'
import ZoneMap from '../components/ZoneMap'
import Modal from '../components/Modal'

export default function LiveMapPage() {
  const [mapMode, setMapMode] = useState('standard')
  const [showHeatmap, setShowHeatmap] = useState(true)
  const [selectedZone, setSelectedZone] = useState(null)

  const handleViewZone = (zoneName) => {
    setSelectedZone({
      name: zoneName,
      status: 'Active',
      density: Math.floor(Math.random() * 100),
      flow: 'Moderate',
      cameras: 3,
      units: 2
    })
  }

  const handleCenterOnAlert = () => {
    alert('📍 Map centered on Gate 3 (Critical Alert Zone)')
  }

  const handleResetView = () => {
    alert('🔄 Map view reset to default')
  }

  const handleExportMap = () => {
    alert('📥 Map exported as PNG\nSaved to: Downloads/city-map-2025-01-05.png')
  }


  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Live Map</h1>
          <p className="text-sm text-slate-500 dark:text-[#90adcb] mt-1">Real-time geospatial monitoring</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowHeatmap(!showHeatmap)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              showHeatmap
                ? 'bg-primary text-white'
                : 'bg-slate-100 dark:bg-[#223649] text-slate-600 dark:text-[#90adcb]'
            }`}
          >
            {showHeatmap ? 'Hide' : 'Show'} Heatmap
          </button>
        </div>
      </div>

      {/* Map Mode Selector */}
      <div className="flex gap-3">
        {['standard', 'satellite', 'thermal'].map((mode) => (
          <button
            key={mode}
            onClick={() => setMapMode(mode)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
              mapMode === mode
                ? 'bg-primary text-white'
                : 'bg-slate-100 dark:bg-[#223649] text-slate-600 dark:text-[#90adcb] hover:bg-slate-200 dark:hover:bg-[#324a61]'
            }`}
          >
            {mode}
          </button>
        ))}
      </div>

      {/* Main Map */}
      <ZoneMap />

      {/* Map Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-4">
          <h3 className="font-bold text-slate-900 dark:text-white mb-3">Active Zones</h3>
          <div className="space-y-2">
            {['Gate 3', 'Central Plaza', 'Sector 4', 'Emergency Exit B'].map((zone) => (
              <div key={zone} className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-[#223649] last:border-0">
                <span className="text-sm text-slate-600 dark:text-[#90adcb]">{zone}</span>
                <button 
                  onClick={() => handleViewZone(zone)}
                  className="text-xs text-primary hover:text-blue-600 font-medium"
                >
                  View
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-4">
          <h3 className="font-bold text-slate-900 dark:text-white mb-3">Layer Controls</h3>
          <div className="space-y-2">
            {['Traffic Flow', 'Crowd Density', 'Security Units', 'Emergency Routes'].map((layer) => (
              <label key={layer} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm text-slate-600 dark:text-[#90adcb]">{layer}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-4">
          <h3 className="font-bold text-slate-900 dark:text-white mb-3">Quick Actions</h3>
          <div className="space-y-2">
            <button 
              onClick={handleCenterOnAlert}
              className="w-full px-3 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
            >
              Center on Alert
            </button>
            <button 
              onClick={handleResetView}
              className="w-full px-3 py-2 bg-slate-100 dark:bg-[#223649] text-slate-600 dark:text-white rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-[#324a61] transition-colors"
            >
              Reset View
            </button>
            <button 
              onClick={handleExportMap}
              className="w-full px-3 py-2 bg-slate-100 dark:bg-[#223649] text-slate-600 dark:text-white rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-[#324a61] transition-colors"
            >
              Export Map
            </button>
          </div>
        </div>
            </div>
      
            <Modal
              isOpen={!!selectedZone}
              onClose={() => setSelectedZone(null)}
              title={selectedZone?.name || 'Zone Details'}
              size="md"
            >
              {selectedZone && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 dark:bg-[#182634] rounded-lg">
                      <p className="text-xs text-slate-500 dark:text-[#90adcb] mb-1">Status</p>
                      <p className="text-lg font-bold text-slate-900 dark:text-white">{selectedZone.status}</p>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-[#182634] rounded-lg">
                      <p className="text-xs text-slate-500 dark:text-[#90adcb] mb-1">Density</p>
                      <p className="text-lg font-bold text-slate-900 dark:text-white">{selectedZone.density}%</p>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-[#182634] rounded-lg">
                      <p className="text-xs text-slate-500 dark:text-[#90adcb] mb-1">Flow Rate</p>
                      <p className="text-lg font-bold text-slate-900 dark:text-white">{selectedZone.flow}</p>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-[#182634] rounded-lg">
                      <p className="text-xs text-slate-500 dark:text-[#90adcb] mb-1">Active Cameras</p>
                      <p className="text-lg font-bold text-slate-900 dark:text-white">{selectedZone.cameras}</p>
                    </div>
                  </div>
                  <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                    <h4 className="font-bold text-slate-900 dark:text-white mb-2">Assigned Units</h4>
                    <p className="text-sm text-slate-600 dark:text-[#90adcb]">{selectedZone.units} security units currently monitoring this zone</p>
                  </div>
                  <button className="w-full px-4 py-3 bg-primary text-white rounded-lg font-medium hover:bg-blue-600 transition-colors">
                    Focus on Zone
                  </button>
                </div>
              )}
            </Modal>
          </div>
  )
}