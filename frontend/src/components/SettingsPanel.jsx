import React, { useState } from 'react'

export default function SettingsPanel({ onClose }) {
  const [activeTab, setActiveTab] = useState('general')

  const handleSave = () => {
    alert('✅ Settings saved successfully!\n\nYour preferences have been updated')
    onClose()
  }


  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-[#101a23] rounded-xl border border-slate-200 dark:border-[#223649] shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 dark:border-[#223649] flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h2>
            <p className="text-sm text-slate-500 dark:text-[#90adcb] mt-1">Manage your dashboard preferences</p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-slate-200 dark:border-[#223649] px-6">
          <div className="flex gap-6">
            {['general', 'display', 'notifications', 'privacy', 'security'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-3 px-1 text-sm font-medium capitalize border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'border-primary text-primary'
                    : 'border-transparent text-slate-500 dark:text-[#90adcb] hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">General Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Auto-refresh Dashboard</p>
                      <p className="text-sm text-slate-500 dark:text-[#90adcb]">Update data automatically</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Sound Alerts</p>
                      <p className="text-sm text-slate-500 dark:text-[#90adcb]">Play sound for critical alerts</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle" />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-900 dark:text-white mb-2">Refresh Interval</label>
                    <select className="w-full px-4 py-2 rounded-lg bg-slate-100 dark:bg-[#223649] border-none text-slate-900 dark:text-white">
                      <option>2 seconds</option>
                      <option>5 seconds</option>
                      <option>10 seconds</option>
                      <option>30 seconds</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'display' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Display Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Dark Mode</p>
                      <p className="text-sm text-slate-500 dark:text-[#90adcb]">Toggle dark theme</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Compact Mode</p>
                      <p className="text-sm text-slate-500 dark:text-[#90adcb]">Show more data in less space</p>
                    </div>
                    <input type="checkbox" className="toggle" />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-900 dark:text-white mb-2">Chart Style</label>
                    <select className="w-full px-4 py-2 rounded-lg bg-slate-100 dark:bg-[#223649] border-none text-slate-900 dark:text-white">
                      <option>Modern</option>
                      <option>Classic</option>
                      <option>Minimal</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Notification Preferences</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Critical Alerts</p>
                      <p className="text-sm text-slate-500 dark:text-[#90adcb]">Notify for critical incidents</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Warning Alerts</p>
                      <p className="text-sm text-slate-500 dark:text-[#90adcb]">Notify for warnings</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Info Updates</p>
                      <p className="text-sm text-slate-500 dark:text-[#90adcb]">Notify for general updates</p>
                    </div>
                    <input type="checkbox" className="toggle" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Email Notifications</p>
                      <p className="text-sm text-slate-500 dark:text-[#90adcb]">Send alerts to email</p>
                    </div>
                    <input type="checkbox" className="toggle" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Privacy Controls</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Face Blurring</p>
                      <p className="text-sm text-slate-500 dark:text-[#90adcb]">Auto-blur faces in feeds</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">License Plate Masking</p>
                      <p className="text-sm text-slate-500 dark:text-[#90adcb]">Hide vehicle plates</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Anonymous Tracking</p>
                      <p className="text-sm text-slate-500 dark:text-[#90adcb]">Use anonymized IDs</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle" />
                  </div>
                  <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                    <div className="flex items-center gap-2 text-success mb-2">
                      <span className="material-symbols-outlined">shield</span>
                      <span className="font-bold text-sm">Privacy Compliant</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-[#90adcb]">
                      All privacy protocols are active and meet international standards
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Security Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block font-medium text-slate-900 dark:text-white mb-2">Session Timeout</label>
                    <select className="w-full px-4 py-2 rounded-lg bg-slate-100 dark:bg-[#223649] border-none text-slate-900 dark:text-white">
                      <option>15 minutes</option>
                      <option>30 minutes</option>
                      <option>1 hour</option>
                      <option>Never</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Two-Factor Authentication</p>
                      <p className="text-sm text-slate-500 dark:text-[#90adcb]">Extra security layer</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Activity Logging</p>
                      <p className="text-sm text-slate-500 dark:text-[#90adcb]">Track user actions</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle" />
                  </div>
                  <button className="w-full px-4 py-3 bg-danger text-white rounded-lg font-medium hover:bg-red-600 transition-colors">
                    Change Password
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-200 dark:border-[#223649] flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-slate-100 dark:bg-[#223649] text-slate-600 dark:text-white rounded-lg font-medium hover:bg-slate-200 dark:hover:bg-[#324a61] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}