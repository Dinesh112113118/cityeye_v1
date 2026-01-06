import React, { useState } from 'react'
import NotificationPanel from './NotificationPanel'
import SettingsPanel from './SettingsPanel'

export default function Header({ onSearch }) {
  const [showNotifications, setShowNotifications] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (onSearch && searchQuery.trim()) {
      onSearch(searchQuery)
    }
  }

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-200 dark:border-[#223649] bg-white/90 dark:bg-[#101a23]/95 backdrop-blur-md px-4 py-3 md:px-8">
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center size-8 rounded bg-primary/10 text-primary">
          <span className="material-symbols-outlined text-2xl">shield_person</span>
        </div>
        <div>
          <h2 className="text-lg font-bold leading-none tracking-tight">CityGuard AI</h2>
          <p className="text-[10px] text-slate-500 dark:text-[#90adcb] uppercase tracking-widest font-bold">Command Center — Courved icons</p>
        </div>
      </div>

      <div className="hidden md:flex flex-1 items-center justify-end gap-6">
        <form onSubmit={handleSearch} className="relative flex items-center w-full max-w-sm">
          <span className="absolute left-3 text-slate-400 dark:text-[#90adcb]"><span className="material-symbols-outlined text-[20px]">search</span></span>
          <input 
            className="w-full h-10 rounded-lg bg-slate-100 dark:bg-[#223649] border-none pl-10 pr-4 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-[#90adcb] focus:ring-2 focus:ring-primary/50" 
            placeholder="Search sectors, units, or incidents..." 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        <div className="flex items-center gap-3">
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative flex size-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-[#223649] text-slate-600 dark:text-[#90adcb] hover:bg-slate-200 dark:hover:bg-[#324a61] transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">notifications</span>
              <span className="absolute top-2 right-2 size-2 rounded-full bg-danger animate-pulse" />
            </button>
            {showNotifications && <NotificationPanel onClose={() => setShowNotifications(false)} />}
          </div>
          <button 
            onClick={() => setShowSettings(true)}
            className="flex size-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-[#223649] text-slate-600 dark:text-[#90adcb] hover:bg-slate-200 dark:hover:bg-[#324a61] transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">settings</span>
          </button>
        </div>

        <div className="h-8 w-px bg-slate-200 dark:bg-[#223649]" />

        <div className="flex items-center gap-3">
          <div className="text-right hidden lg:block">
            <p className="text-sm font-bold leading-none">Officer K. Deckard</p>
            <p className="text-xs text-slate-500 dark:text-[#90adcb]">Level 5 Clearance</p>
          </div>
          <div className="size-10 rounded-full bg-cover bg-center ring-2 ring-slate-200 dark:ring-[#223649]" data-alt="Portrait of security officer in uniform" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCM-B-o6_RUAoEbHmxWrI_vKALwE9soRkYEtcZ_Q50DROaeeZ6n5tQWIye6LsL07jAWUohh5qSQd6NBJ3fwfi5mtLW0-4t1FYeLHj_soXpb7SO0ZLjg6nZWr4MKNBXzmOXttE5-LuOvB_GWJYXVdyptT6oqwQ2EyX3TgFws2gzbeaNJwRR90i0PzezERlDmrDjoORqFA1Kpfu7JBkvXJpaBaEiTqhyn4jyHGCrFNaE8_wbBuTFAbNeHfxeDKzSataBDKGZeIeb-kiU')` }} />
        </div>
      </div>

      <button className="md:hidden flex size-10 items-center justify-center text-slate-600 dark:text-white">
        <span className="material-symbols-outlined">menu</span>
      </button>

      {showSettings && <SettingsPanel onClose={() => setShowSettings(false)} />}
    </header>
  )
}
