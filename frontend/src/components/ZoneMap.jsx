import React, { useEffect, useState } from 'react'
import { generateZoneMarkers } from '../mockData'

export default function ZoneMap() {
  const [markers, setMarkers] = useState([])
  const [hoveredMarker, setHoveredMarker] = useState(null)

  useEffect(() => {
    setMarkers(generateZoneMarkers())

    // Simulate dynamic status changes every 3 seconds
    const interval = setInterval(() => {
      setMarkers(prev => prev.map(marker => {
        const rand = Math.random()
        if (rand > 0.7) {
          const newDensity = Math.floor(Math.random() * 50 + 30)
          return {
            ...marker,
            density: newDensity,
            status: newDensity > 85 ? 'CRITICAL' : newDensity > 65 ? 'WARNING' : 'NORMAL',
            flowRate: newDensity > 85 ? 'Congested' : newDensity > 65 ? 'Slowing' : 'Free Flow'
          }
        }
        return marker
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const getMarkerColor = (status) => {
    switch (status) {
      case 'CRITICAL':
        return 'bg-danger border-danger shadow-danger/50'
      case 'WARNING':
        return 'bg-warning border-warning shadow-warning/50'
      default:
        return 'bg-success border-success shadow-success/50'
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white/85 dark:bg-[#101a23]/75 backdrop-blur-md shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">2D Geospatial Map</h3>
          <p className="text-xs text-slate-500 dark:text-[#90adcb] uppercase tracking-wider font-medium">Campus Overview</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-[#90adcb]">
            <div className="size-2 rounded-full bg-success" />
            <span>Free Flow</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-[#90adcb]">
            <div className="size-2 rounded-full bg-warning" />
            <span>Converging</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-[#90adcb]">
            <div className="size-2 rounded-full bg-danger animate-pulse" />
            <span>Risk Rising</span>
          </div>
        </div>
      </div>

      <div className="relative rounded-lg overflow-hidden bg-slate-900 border border-slate-700 aspect-[16/10]">
        {/* Map Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-70"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1722082839841-45473f5a15cf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyM3x8QWVyaWFsJTIwdmlldyUyMG9mJTIwY2l0eSUyMGRpc3RyaWN0JTIwd2l0aCUyMHN0cmVldHMlMjBhbmQlMjBidWlsZGluZ3MlMjBmb3IlMjBzdXJ2ZWlsbGFuY2UlMjBtYXAlMjB1cmJhbiUyMGNpdHl8ZW58MHwwfHx8MTc2NzU5ODc5M3ww&ixlib=rb-4.1.0&q=85')` 
          }}
        />

        {/* Grid Overlay */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />

        {/* Zone Markers */}
        {markers.map((marker) => (
          <div
            key={marker.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
            style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
            onMouseEnter={() => setHoveredMarker(marker)}
            onMouseLeave={() => setHoveredMarker(null)}
          >
            {/* Outer pulse ring for critical zones */}
            {marker.status === 'CRITICAL' && (
              <div className={`absolute inset-0 -m-2 size-10 rounded-full ${getMarkerColor(marker.status)} animate-ping opacity-75`} />
            )}
            
            {/* Main marker */}
            <div className={`relative size-6 rounded-full border-2 ${getMarkerColor(marker.status)} shadow-lg cursor-pointer transition-transform hover:scale-125`}>
              <div className="absolute inset-0.5 rounded-full bg-current opacity-50" />
            </div>

            {/* Hover Tooltip */}
            {hoveredMarker?.id === marker.id && (
              <div className="absolute left-1/2 -translate-x-1/2 -top-24 z-20 pointer-events-none">
                <div className="bg-slate-900/95 backdrop-blur-md border border-slate-700 rounded-lg p-3 shadow-2xl min-w-[180px]">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-bold text-white text-sm">{marker.name}</p>
                    <span className={`inline-flex items-center text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                      marker.status === 'CRITICAL' 
                        ? 'bg-danger/20 text-danger'
                        : marker.status === 'WARNING'
                        ? 'bg-warning/20 text-warning'
                        : 'bg-success/20 text-success'
                    }`}>
                      {marker.status}
                    </span>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="text-slate-400">Density:</span>
                      <span className="font-bold">{marker.density}%</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="text-slate-400">Flow Rate:</span>
                      <span className="font-bold">{marker.flowRate}</span>
                    </div>
                  </div>
                  {/* Arrow pointer */}
                  <div className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-2 h-2 bg-slate-900 border-r border-b border-slate-700 rotate-45" />
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Compass */}
        <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-sm border border-slate-700 rounded-lg p-2">
          <div className="relative size-12 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-3xl">navigation</span>
            <span className="absolute -top-1 text-[10px] font-bold text-white">N</span>
          </div>
        </div>

        {/* Scale */}
        <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-sm border border-slate-700 rounded px-3 py-1.5">
          <div className="flex items-center gap-2 text-xs text-white">
            <div className="flex items-center gap-1">
              <div className="w-8 h-0.5 bg-white" />
              <span className="font-mono">500m</span>
            </div>
          </div>
        </div>

        {/* Live Status */}
        <div className="absolute top-4 right-4 flex items-center gap-2 bg-slate-900/80 backdrop-blur-sm border border-slate-700 rounded-full px-3 py-1.5">
          <span className="size-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs font-bold text-white">LIVE</span>
        </div>
      </div>

      <div className="mt-4 text-xs text-slate-500 dark:text-[#90adcb]">
        <span className="flex items-center gap-1.5">
          <span className="material-symbols-outlined text-sm">info</span>
          Hover over markers for detailed zone information
        </span>
      </div>
    </div>
  )
}