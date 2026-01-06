import { create } from 'zustand'

const initialIncidents = [
  { id: 'i1', level: 'CRITICAL', title: 'Crowd Surge Predicted', desc: 'Sector 7 - Central Plaza. Density exceeding safety threshold.', time: 'Now', confidence: 94, sector: 'SECTOR 7' },
  { id: 'i2', level: 'WARNING', title: 'Traffic Congestion', desc: 'Sector 3 - Main Avenue. Flow rate dropping rapidly.', time: '2m ago' },
  { id: 'i3', level: 'INFO', title: 'Shift Change', desc: 'Unit 4 and 5 active in Sector 1.', time: '15m ago' }
]

export const useAppStore = create((set, get) => ({
  riskLevel: 'NORMAL',
  criticalSector: null,
  incidents: initialIncidents,
  setRisk: (level, sector = null) => set({ riskLevel: level, criticalSector: sector }),
  addIncident: (incident) => set((s) => ({ incidents: [incident, ...s.incidents] })),
  removeIncident: (id) => set((s) => ({ incidents: s.incidents.filter((i) => i.id !== id) })),
  clearIncidents: () => set({ incidents: [] }),
}))