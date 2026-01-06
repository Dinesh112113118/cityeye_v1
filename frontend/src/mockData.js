// Mock data generator for live streaming simulation

export const generateHistoricalData = () => {
  const now = new Date()
  const data = []
  
  for (let i = 12; i >= 0; i--) {
    const time = new Date(now - i * 5 * 60 * 1000) // 5-minute intervals
    const baseCount = 8 + Math.random() * 3
    data.push({
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      actualCount: baseCount + Math.sin(i * 0.5) * 2,
      predictedCount: null,
      timestamp: time.getTime()
    })
  }
  
  return data
}

export const generatePredictiveData = () => {
  const now = new Date()
  const data = []
  
  // Add 6 future predictions (30 seconds ahead, shown as 30 minutes for visualization)
  for (let i = 1; i <= 6; i++) {
    const time = new Date(now.getTime() + i * 5 * 60 * 1000)
    const riskFactor = 1 + (i * 0.3) // Escalating risk
    data.push({
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      actualCount: null,
      predictedCount: 11 + (i * 1.5) + Math.random() * 2,
      timestamp: time.getTime()
    })
  }
  
  return data
}

export const generateAlerts = () => {
  const alertTypes = [
    {
      type: 'CRITICAL',
      title: 'CRITICAL RISK: GATE 3',
      directive: 'Action Required: Open Emergency Exit B.',
      sector: 'Gate 3',
      confidence: 94,
      timestamp: Date.now()
    },
    {
      type: 'CRITICAL',
      title: 'CROWD SURGE DETECTED',
      directive: 'Deploy Units 5 & 6 to Central Plaza immediately.',
      sector: 'Central Plaza',
      confidence: 89,
      timestamp: Date.now() - 120000
    },
    {
      type: 'WARNING',
      title: 'Traffic Congestion Building',
      directive: 'Divert traffic via Route B. Monitor for 10 minutes.',
      sector: 'Sector 4',
      confidence: 76,
      timestamp: Date.now() - 300000
    },
    {
      type: 'INFO',
      title: 'Routine Checkpoint Clear',
      directive: 'No action required. Continue monitoring.',
      sector: 'Gate 1',
      confidence: null,
      timestamp: Date.now() - 480000
    }
  ]
  
  return alertTypes
}

export const generateSurveillanceFeeds = () => [
  {
    id: 'cam-01',
    name: 'Gate 3 - Main Entrance',
    status: 'OVERCROWDED',
    privacyMode: false,
    imageUrl: 'https://images.unsplash.com/photo-1676036633191-ca2c6aac0b63?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxUcmFmZmljJTIwY2FtZXJhJTIwdmlldyUyMG9mJTIwYnVzeSUyMGludGVyc2VjdGlvbiUyMHRyYWZmaWN8ZW58MHwwfHx8MTc2NzU5ODc5M3ww&ixlib=rb-4.1.0&q=85',
    attribution: 'Gabriel Ramos on Unsplash'
  },
  {
    id: 'cam-02',
    name: 'Central Plaza',
    status: 'NORMAL',
    privacyMode: true,
    imageUrl: 'https://images.unsplash.com/photo-1703145206886-c68ebbc083b3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxUcmFmZmljJTIwY2FtZXJhJTIwdmlldyUyMG9mJTIwYnVzeSUyMGludGVyc2VjdGlvbiUyMHRyYWZmaWN8ZW58MHwwfHx8MTc2NzU5ODc5M3ww&ixlib=rb-4.1.0&q=85',
    attribution: 'Duc Van on Unsplash'
  },
  {
    id: 'cam-03',
    name: 'Sector 4 - Traffic Flow',
    status: 'STALLED',
    privacyMode: true,
    imageUrl: 'https://images.pexels.com/photos/30546987/pexels-photo-30546987.jpeg',
    attribution: 'tommy picone on Pexels'
  },
  {
    id: 'cam-04',
    name: 'Emergency Exit B',
    status: 'NORMAL',
    privacyMode: false,
    imageUrl: 'https://images.unsplash.com/photo-1724329369810-df1bba562302?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxM3x8VHJhZmZpYyUyMGNhbWVyYSUyMHZpZXclMjBvZiUyMGJ1c3klMjBpbnRlcnNlY3Rpb24lMjB0cmFmZmljfGVufDB8MHx8fDE3Njc1OTg3OTN8MA&ixlib=rb-4.1.0&q=85',
    attribution: 'Sung Jin Cho on Unsplash'
  }
]

export const generateZoneMarkers = () => [
  {
    id: 'zone-1',
    name: 'Gate 3',
    status: 'CRITICAL',
    x: 65,
    y: 45,
    density: 94,
    flowRate: 'Congested'
  },
  {
    id: 'zone-2',
    name: 'Central Plaza',
    status: 'WARNING',
    x: 50,
    y: 55,
    density: 76,
    flowRate: 'Slowing'
  },
  {
    id: 'zone-3',
    name: 'Sector 4',
    status: 'WARNING',
    x: 35,
    y: 40,
    density: 68,
    flowRate: 'Moderate'
  },
  {
    id: 'zone-4',
    name: 'Gate 1',
    status: 'NORMAL',
    x: 20,
    y: 60,
    density: 42,
    flowRate: 'Free Flow'
  },
  {
    id: 'zone-5',
    name: 'Emergency Exit B',
    status: 'NORMAL',
    x: 75,
    y: 70,
    density: 28,
    flowRate: 'Free Flow'
  },
  {
    id: 'zone-6',
    name: 'Sector 7',
    status: 'NORMAL',
    x: 55,
    y: 25,
    density: 35,
    flowRate: 'Free Flow'
  }
]