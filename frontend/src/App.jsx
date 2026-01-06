import React, { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import DashboardPage from './pages/DashboardPage'
import LiveMapPage from './pages/LiveMapPage'
import CrowdDensityPage from './pages/CrowdDensityPage'
import TrafficFlowPage from './pages/TrafficFlowPage'
import IncidentHistoryPage from './pages/IncidentHistoryPage'
import AIPredictionsPage from './pages/AIPredictionsPage'

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [searchResults, setSearchResults] = useState(null)

  const handleSearch = (query) => {
    // Simple search implementation
    setSearchResults(`Showing results for: "${query}"`)
    setTimeout(() => setSearchResults(null), 3000)
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage />
      case 'livemap':
        return <LiveMapPage />
      case 'crowd':
        return <CrowdDensityPage />
      case 'traffic':
        return <TrafficFlowPage />
      case 'history':
        return <IncidentHistoryPage />
      case 'ai':
        return <AIPredictionsPage />
      default:
        return <DashboardPage />
    }
  }

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display overflow-x-hidden min-h-screen">
      <Header onSearch={handleSearch} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="mx-auto max-w-7xl">
            {searchResults && (
              <div className="mb-6 p-4 bg-primary/10 border border-primary/30 rounded-lg">
                <p className="text-sm text-slate-900 dark:text-white">{searchResults}</p>
              </div>
            )}
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  )
}