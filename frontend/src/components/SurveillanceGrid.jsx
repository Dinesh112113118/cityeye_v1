import React, { useEffect, useState } from 'react'
import { generateSurveillanceFeeds } from '../mockData'
import Modal from './Modal'

export default function SurveillanceGrid() {
  const [feeds, setFeeds] = useState([])
  const [expandedFeed, setExpandedFeed] = useState(null)


  useEffect(() => {
    setFeeds(generateSurveillanceFeeds())

    // Simulate status changes every 5 seconds
    const interval = setInterval(() => {
      setFeeds(prev => prev.map(feed => {
        const rand = Math.random()
        if (rand > 0.7) {
          return {
            ...feed,
            status: rand > 0.85 ? 'OVERCROWDED' : rand > 0.75 ? 'STALLED' : 'NORMAL'
          }
        }
        return feed
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white/85 dark:bg-[#101a23]/75 backdrop-blur-md shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">Live Surveillance Grid</h3>
          <p className="text-xs text-slate-500 dark:text-[#90adcb] uppercase tracking-wider font-medium">Real-Time Camera Feeds</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 text-xs font-bold text-success">
          <span className="material-symbols-outlined text-sm">videocam</span>
          {feeds.length} Active
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {feeds.map((feed) => (
          <div
            key={feed.id}
            className="relative group rounded-lg overflow-hidden border border-slate-200 dark:border-[#223649] bg-slate-900 aspect-video"
          >
            {/* Feed Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${feed.imageUrl}')` }}
            />

            {/* Privacy Mode Overlay */}
            {feed.privacyMode && (
              <div className="absolute top-3 left-3 z-20">
                <div className="flex items-center gap-1.5 bg-success/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-xs font-bold shadow-lg">
                  <span className="material-symbols-outlined text-sm">shield</span>
                  Privacy Shield Active
                </div>
              </div>
            )}

            {/* Status Badge */}
            <div className="absolute top-3 right-3 z-20">
              <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold shadow-lg backdrop-blur-sm ${
                feed.status === 'OVERCROWDED' 
                  ? 'bg-danger/90 text-white'
                  : feed.status === 'STALLED'
                  ? 'bg-warning/90 text-white'
                  : 'bg-success/90 text-white'
              }`}>
                <span className="size-1.5 rounded-full bg-white animate-pulse" />
                {feed.status}
              </div>
            </div>

            {/* Warning Overlay for Critical Status */}
            {(feed.status === 'OVERCROWDED' || feed.status === 'STALLED') && (
              <div className="absolute inset-0 bg-danger/40 backdrop-blur-[1px] flex items-center justify-center z-10">
                <div className="flex flex-col items-center gap-2 text-white">
                  <span className="material-symbols-outlined text-5xl drop-shadow-lg animate-pulse">warning</span>
                  <p className="text-sm font-bold uppercase tracking-wider drop-shadow-lg">
                    {feed.status === 'OVERCROWDED' ? 'Crowd Alert' : 'Feed Stalled'}
                  </p>
                </div>
              </div>
            )}

            {/* Bottom Info Bar */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 z-20">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-white font-bold text-sm mb-0.5">{feed.name}</p>
                  <p className="text-white/70 text-[10px]">{feed.id.toUpperCase()}</p>
                </div>
                <button 
                  onClick={() => setExpandedFeed(feed)}
                  className="flex items-center gap-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-2.5 py-1 rounded text-xs font-medium transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">fullscreen</span>
                  View
                </button>
              </div>
            </div>

            {/* Live Indicator */}
            <div className="absolute bottom-3 left-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="flex items-center gap-1.5 bg-danger/90 backdrop-blur-sm text-white px-2 py-0.5 rounded text-[10px] font-bold">
                <span className="size-1.5 rounded-full bg-white animate-pulse" />
                LIVE
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-[#90adcb]">
        <span className="flex items-center gap-1.5">
          <span className="material-symbols-outlined text-sm">visibility_off</span>
          Ethical Privacy: Faces automatically blurred
        </span>
        <span className="flex items-center gap-1.5">
          <span className="material-symbols-outlined text-sm">update</span>
          Updated 2s ago
        </span>
      </div>

      <Modal
        isOpen={!!expandedFeed}
        onClose={() => setExpandedFeed(null)}
        title={expandedFeed?.name || 'Live Feed'}
        size="xl"
      >
        {expandedFeed && (
          <div className="space-y-4">
            <div className="relative rounded-lg overflow-hidden bg-slate-900 aspect-video">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${expandedFeed.imageUrl}')` }}
              />
              
              {expandedFeed.privacyMode && (
                <div className="absolute top-4 left-4 z-20">
                  <div className="flex items-center gap-1.5 bg-success/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm font-bold">
                    <span className="material-symbols-outlined">shield</span>
                    Privacy Active
                  </div>
                </div>
              )}

              <div className="absolute top-4 right-4 z-20">
                <div className="flex items-center gap-2 bg-danger/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm font-bold">
                  <span className="size-2 rounded-full bg-white animate-pulse" />
                  LIVE
                </div>
              </div>

              <div className="absolute bottom-4 left-4 right-4 z-20">
                <div className="bg-black/80 backdrop-blur-md rounded-lg p-3">
                  <p className="text-white font-bold">{expandedFeed.name}</p>
                  <p className="text-white/70 text-sm">{expandedFeed.id.toUpperCase()}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 bg-slate-50 dark:bg-[#182634] rounded-lg">
                <p className="text-xs text-slate-500 dark:text-[#90adcb] mb-1">Status</p>
                <p className="font-bold text-slate-900 dark:text-white">{expandedFeed.status}</p>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-[#182634] rounded-lg">
                <p className="text-xs text-slate-500 dark:text-[#90adcb] mb-1">Privacy Mode</p>
                <p className="font-bold text-slate-900 dark:text-white">{expandedFeed.privacyMode ? 'Active' : 'Inactive'}</p>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-[#182634] rounded-lg">
                <p className="text-xs text-slate-500 dark:text-[#90adcb] mb-1">Resolution</p>
                <p className="font-bold text-slate-900 dark:text-white">1920x1080</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-blue-600 transition-colors">
                Download Snapshot
              </button>
              <button className="flex-1 px-4 py-2 bg-slate-100 dark:bg-[#223649] text-slate-600 dark:text-white rounded-lg font-medium hover:bg-slate-200 dark:hover:bg-[#324a61] transition-colors">
                Report Issue
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}