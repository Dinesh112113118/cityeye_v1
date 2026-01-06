import React, { useState } from 'react'
import Modal from '../components/Modal'

const historicalIncidents = [
  { id: 1, date: '2025-01-05', time: '14:23', type: 'CRITICAL', title: 'Crowd Surge at Gate 3', resolved: true, duration: '12 min' },
  { id: 2, date: '2025-01-05', time: '13:45', type: 'WARNING', title: 'Traffic Congestion Sector 4', resolved: true, duration: '25 min' },
  { id: 3, date: '2025-01-05', time: '12:15', type: 'CRITICAL', title: 'Emergency Exit Blocked', resolved: true, duration: '8 min' },
  { id: 4, date: '2025-01-04', time: '18:32', type: 'WARNING', title: 'Unauthorized Access Attempt', resolved: true, duration: '15 min' },
  { id: 5, date: '2025-01-04', time: '16:20', type: 'INFO', title: 'Scheduled Maintenance', resolved: true, duration: '45 min' },
  { id: 6, date: '2025-01-04', time: '14:05', type: 'CRITICAL', title: 'System Alert - Sector 7', resolved: true, duration: '20 min' },
  { id: 7, date: '2025-01-03', time: '11:15', type: 'WARNING', title: 'High Density Alert', resolved: true, duration: '30 min' },
  { id: 8, date: '2025-01-03', time: '09:40', type: 'INFO', title: 'Shift Change Notification', resolved: true, duration: '5 min' },
]

export default function IncidentHistoryPage() {
  const [filter, setFilter] = useState('ALL')
  const [dateRange, setDateRange] = useState('7days')
  const [selectedIncident, setSelectedIncident] = useState(null)

  const handleViewDetails = (incident) => {
    setSelectedIncident(incident)
  }

  const handleExportCSV = () => {
    alert('📥 Exporting incident history as CSV\n\nFile: incident-history-2025-01-05.csv\nSaved to Downloads')
  }

  const handleGenerateReport = () => {
    alert('📊 Generating comprehensive incident report\n\nIncluding:\n- Incident timeline\n- Response analytics\n- Pattern analysis\n\nReport will be ready in 30 seconds')
  }


  const filteredIncidents = historicalIncidents.filter(incident => 
    filter === 'ALL' ? true : incident.type === filter
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Incident History</h1>
        <p className="text-sm text-slate-500 dark:text-[#90adcb] mt-1">Historical incident tracking and analytics</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
          <p className="text-sm font-medium text-slate-500 dark:text-[#90adcb] mb-2">Total Incidents</p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{historicalIncidents.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
          <p className="text-sm font-medium text-slate-500 dark:text-[#90adcb] mb-2">Critical</p>
          <p className="text-3xl font-bold text-danger">
            {historicalIncidents.filter(i => i.type === 'CRITICAL').length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
          <p className="text-sm font-medium text-slate-500 dark:text-[#90adcb] mb-2">Warnings</p>
          <p className="text-3xl font-bold text-warning">
            {historicalIncidents.filter(i => i.type === 'WARNING').length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
          <p className="text-sm font-medium text-slate-500 dark:text-[#90adcb] mb-2">Avg Response</p>
          <p className="text-3xl font-bold text-success">18 min</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          {['ALL', 'CRITICAL', 'WARNING', 'INFO'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === type
                  ? 'bg-primary text-white'
                  : 'bg-slate-100 dark:bg-[#223649] text-slate-600 dark:text-[#90adcb] hover:bg-slate-200 dark:hover:bg-[#324a61]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        <select 
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-[#223649] text-slate-600 dark:text-white text-sm border-none"
        >
          <option value="24hours">Last 24 Hours</option>
          <option value="7days">Last 7 Days</option>
          <option value="30days">Last 30 Days</option>
          <option value="all">All Time</option>
        </select>
      </div>

      {/* Incident List */}
      <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 dark:bg-[#182634] border-b border-slate-200 dark:border-[#223649]">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-[#90adcb] uppercase tracking-wider">Date & Time</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-[#90adcb] uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-[#90adcb] uppercase tracking-wider">Incident</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-[#90adcb] uppercase tracking-wider">Duration</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-[#90adcb] uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-[#90adcb] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#223649]">
              {filteredIncidents.map((incident) => (
                <tr key={incident.id} className="hover:bg-slate-50 dark:hover:bg-[#182634] transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{incident.date}</p>
                      <p className="text-xs text-slate-500 dark:text-[#90adcb]">{incident.time}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
                      incident.type === 'CRITICAL' ? 'bg-danger/20 text-danger' :
                      incident.type === 'WARNING' ? 'bg-warning/20 text-warning' :
                      'bg-primary/20 text-primary'
                    }`}>
                      {incident.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{incident.title}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm text-slate-600 dark:text-[#90adcb]">{incident.duration}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
                      <span className="material-symbols-outlined text-sm">check_circle</span>
                      Resolved
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button 
                      onClick={() => handleViewDetails(incident)}
                      className="text-sm text-primary hover:text-blue-600 font-medium"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Export Options */}
      <div className="flex justify-end gap-3">
        <button 
          onClick={handleExportCSV}
          className="px-4 py-2 bg-slate-100 dark:bg-[#223649] text-slate-600 dark:text-white rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-[#324a61] transition-colors flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-lg">download</span>
          Export CSV
        </button>
        <button 
          onClick={handleGenerateReport}
          className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-lg">summarize</span>
          Generate Report
        </button>
      </div>

      <Modal
        isOpen={!!selectedIncident}
        onClose={() => setSelectedIncident(null)}
        title="Incident Details"
        size="lg"
      >
        {selectedIncident && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-[#90adcb] mb-1">Incident ID</p>
                <p className="font-bold text-slate-900 dark:text-white">INC-{selectedIncident.id.toString().padStart(6, '0')}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-[#90adcb] mb-1">Type</p>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
                  selectedIncident.type === 'CRITICAL' ? 'bg-danger/20 text-danger' :
                  selectedIncident.type === 'WARNING' ? 'bg-warning/20 text-warning' :
                  'bg-primary/20 text-primary'
                }`}>
                  {selectedIncident.type}
                </span>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-[#90adcb] mb-1">Date & Time</p>
                <p className="font-bold text-slate-900 dark:text-white">{selectedIncident.date} {selectedIncident.time}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-[#90adcb] mb-1">Duration</p>
                <p className="font-bold text-slate-900 dark:text-white">{selectedIncident.duration}</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-2">Description</h4>
              <p className="text-sm text-slate-600 dark:text-[#90adcb]">{selectedIncident.title}</p>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-2">Response Timeline</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="size-2 rounded-full bg-primary mt-1.5" />
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Incident Detected</p>
                    <p className="text-xs text-slate-500 dark:text-[#90adcb]">{selectedIncident.time}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="size-2 rounded-full bg-warning mt-1.5" />
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Units Dispatched</p>
                    <p className="text-xs text-slate-500 dark:text-[#90adcb]">2 minutes after detection</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="size-2 rounded-full bg-success mt-1.5" />
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Incident Resolved</p>
                    <p className="text-xs text-slate-500 dark:text-[#90adcb]">Total duration: {selectedIncident.duration}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
              <div className="flex items-center gap-2 text-success mb-1">
                <span className="material-symbols-outlined">check_circle</span>
                <span className="font-bold text-sm">Status: Resolved</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-[#90adcb]">
                All safety protocols followed. No casualties reported.
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}